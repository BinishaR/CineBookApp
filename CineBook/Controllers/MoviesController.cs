using CineBook.Dtos;
using CineBook.Domain.Entities;
using CineBook.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CineBook.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MoviesController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IWebHostEnvironment _env;

        public MoviesController(AppDbContext context, IWebHostEnvironment env)
        {
            _context = context;
            _env = env;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<MovieDto>>> GetAll()
        {
            var movies = await _context.Movies.ToListAsync();
            return movies.Select(m => new MovieDto
            {
                Id = m.Id,
                Title = m.Title,
                Genre = m.Genre,
                DurationMinutes = m.DurationMinutes,
                Description = m.Description,
                PosterImageUrl = m.PosterImageUrl,
                StartDate = m.StartDate,
                EndDate = m.EndDate
            }).ToList();
        }

        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<ActionResult<MovieDto>> Create([FromForm] CreateMovieDto dto)
        {
            if (dto.PosterImage == null || dto.PosterImage.Length == 0)
                return BadRequest("Poster image is required");

            var fileName = $"{Guid.NewGuid()}{Path.GetExtension(dto.PosterImage.FileName)}";
            var savePath = Path.Combine(_env.WebRootPath, "images", fileName);

            Directory.CreateDirectory(Path.GetDirectoryName(savePath)!);

            using (var stream = new FileStream(savePath, FileMode.Create))
            {
                await dto.PosterImage.CopyToAsync(stream);
            }

            var movie = new Movie
            {
                Title = dto.Title,
                Genre = dto.Genre,
                DurationMinutes = dto.DurationMinutes,
                Description = dto.Description,
                PosterImageUrl = $"/images/{fileName}",
                StartDate = dto.StartDate,
                EndDate = dto.EndDate
            };

            _context.Movies.Add(movie);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetAll), new { id = movie.Id }, dto);
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromForm] CreateMovieDto dto)
        {
            var movie = await _context.Movies.FindAsync(id);
            if (movie == null) return NotFound();

            movie.Title = dto.Title;
            movie.Genre = dto.Genre;
            movie.DurationMinutes = dto.DurationMinutes;
            movie.Description = dto.Description;
            movie.StartDate = dto.StartDate;
            movie.EndDate = dto.EndDate;

            if (dto.PosterImage != null)
            {
                var fileName = $"{Guid.NewGuid()}{Path.GetExtension(dto.PosterImage.FileName)}";
                var savePath = Path.Combine(_env.WebRootPath, "images", fileName);
                Directory.CreateDirectory(Path.GetDirectoryName(savePath)!);

                using (var stream = new FileStream(savePath, FileMode.Create))
                {
                    await dto.PosterImage.CopyToAsync(stream);
                }

                movie.PosterImageUrl = $"/images/{fileName}";
            }

            await _context.SaveChangesAsync();
            return NoContent();
        }

        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var movie = await _context.Movies.FindAsync(id);
            if (movie == null) return NotFound();

            _context.Movies.Remove(movie);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
