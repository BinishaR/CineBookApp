using CineBook.Data;
using CineBook.Domain.Entities;
using CineBook.Dtos;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CineBook.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TheatersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TheatersController(AppDbContext context)
        {
            _context = context;
        }

        // ✅ GET: api/Theaters
        [HttpGet]
        public async Task<ActionResult<IEnumerable<TheaterDto>>> GetAll()
        {
            var theaters = await _context.Theaters
                .Select(t => new TheaterDto
                {
                    Id = t.Id,
                    Name = t.Name,
                    Location = t.Location,
                    Capacity = t.Capacity
                })
                .ToListAsync();

            return Ok(theaters);
        }

        // ✅ GET: api/Theaters/5
        [HttpGet("{id}")]
        public async Task<ActionResult<TheaterDto>> GetById(int id)
        {
            var theater = await _context.Theaters.FindAsync(id);

            if (theater == null)
                return NotFound();

            var dto = new TheaterDto
            {
                Id = theater.Id,
                Name = theater.Name,
                Location = theater.Location,
                Capacity = theater.Capacity
            };

            return Ok(dto);
        }

        // ✅ POST: api/Theaters (Admin only)
        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<TheaterDto>> Create(CreateTheaterDto dto)
        {
            var theater = new Theater
            {
                Name = dto.Name,
                Location = dto.Location,
                Capacity = dto.Capacity
            };

            _context.Theaters.Add(theater);
            await _context.SaveChangesAsync();

            var resultDto = new TheaterDto
            {
                Id = theater.Id,
                Name = theater.Name,
                Location = theater.Location,
                Capacity = theater.Capacity
            };

            return CreatedAtAction(nameof(GetById), new { id = theater.Id }, resultDto);
        }

        // ✅ PUT: api/Theaters/5 (Admin only)
        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Update(int id, UpdateTheaterDto dto)
        {
            var theater = await _context.Theaters.FindAsync(id);

            if (theater == null)
                return NotFound();

            theater.Name = dto.Name;
            theater.Location = dto.Location;
            theater.Capacity = dto.Capacity;

            await _context.SaveChangesAsync();

            return NoContent();
        }

        // ✅ DELETE: api/Theaters/5 (Admin only)
        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            var theater = await _context.Theaters.FindAsync(id);

            if (theater == null)
                return NotFound();

            _context.Theaters.Remove(theater);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
