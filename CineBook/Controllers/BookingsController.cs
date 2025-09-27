using CineBook.Data;
using CineBook.Domain.Entities;
using CineBook.Dtos;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;


namespace CineBook.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize] // Only logged-in users can book
    public class BookingsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public BookingsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("mybookings")]
        public async Task<ActionResult<IEnumerable<BookingDto>>> GetMyBookings()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null) return Unauthorized();

            var bookings = await _context.Bookings
                .Include(b => b.BookingSeats)
                .Include(b => b.ShowTime)
                    .ThenInclude(st => st.Movie)
                .Include(b => b.ShowTime)
                    .ThenInclude(st => st.Theater)
                .Where(b => b.UserId == userId)
                .ToListAsync();

            return bookings.Select(b => new BookingDto
            {
                Id = b.Id,
                ShowTimeId = b.ShowTimeId,
                UserId = b.UserId,
                NumberOfSeats = b.BookingSeats.Count,
                SeatNumbers = b.BookingSeats.Select(bs => bs.SeatNumber).ToList()
            }).ToList();
        }



        [HttpGet("booked-seats/{showtimeId}")]
        public async Task<IActionResult> GetBookedSeatsForShowtime(int showtimeId)
        {
            var bookings = await _context.Bookings
                .Where(b => b.ShowTimeId == showtimeId)
                .Include(b => b.BookingSeats) // include related seats
                .ToListAsync();

            var bookedSeats = bookings
                .SelectMany(b => b.BookingSeats)
                .Select(bs => bs.SeatNumber)
                .ToList();

            return Ok(bookedSeats);
        }




        [HttpPost]
        public async Task<ActionResult<BookingDto>> Create(CreateBookingDto dto)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null) return Unauthorized();

            var showTime = await _context.ShowTimes
                .Include(st => st.Theater)
                .Include(st => st.Movie)
                .Include(st => st.Bookings)
                    .ThenInclude(b => b.BookingSeats)
                .FirstOrDefaultAsync(st => st.Id == dto.ShowTimeId);

            if (showTime == null) return NotFound("ShowTime not found");

            // Check available seats
            var bookedSeats = showTime.Bookings.SelectMany(b => b.BookingSeats).Select(bs => bs.SeatNumber).ToHashSet();
            if (dto.SeatNumbers.Any(sn => bookedSeats.Contains(sn)))
                return BadRequest("One or more seats already booked");

            if (dto.SeatNumbers.Count > showTime.Theater.Capacity)
                return BadRequest("Exceeds theater capacity");

            var booking = new Booking
            {
                UserId = userId,
                ShowTimeId = dto.ShowTimeId,
                BookingDate = DateTime.UtcNow,
                BookingSeats = dto.SeatNumbers.Select(sn => new BookingSeat
                {
                    SeatNumber = sn
                }).ToList()
            };

            _context.Bookings.Add(booking);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetMyBookings), new { id = booking.Id }, dto);
        }
    }
}
