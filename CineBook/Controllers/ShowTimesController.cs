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
    public class ShowTimesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ShowTimesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ShowTimeDto>>> GetAll()
        {
            var showTimes = await _context.ShowTimes
                .Include(st => st.Movie)
                .Include(st => st.Theater)
                .ToListAsync();

            return showTimes.Select(st => new ShowTimeDto
            {
                Id = st.Id,
                MovieId = st.MovieId,
                MovieTitle = st.Movie.Title,
                TheaterId = st.TheaterId,
                TheaterName = st.Theater.Name,
                StartTime = st.StartTime
            }).ToList();
        }

        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<ActionResult<ShowTimeDto>> Create(CreateShowTimeDto dto)
        {
            var showTime = new ShowTime
            {
                MovieId = dto.MovieId,
                TheaterId = dto.TheaterId,
                StartTime = dto.StartTime
            };

            _context.ShowTimes.Add(showTime);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetAll), new { id = showTime.Id }, dto);
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, CreateShowTimeDto dto)
        {
            var showTime = await _context.ShowTimes.FindAsync(id);
            if (showTime == null) return NotFound();

            showTime.MovieId = dto.MovieId;
            showTime.TheaterId = dto.TheaterId;
            showTime.StartTime = dto.StartTime;

            await _context.SaveChangesAsync();
            return NoContent();
        }

        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var showTime = await _context.ShowTimes.FindAsync(id);
            if (showTime == null) return NotFound();

            _context.ShowTimes.Remove(showTime);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
