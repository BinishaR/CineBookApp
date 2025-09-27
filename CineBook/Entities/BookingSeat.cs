using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CineBook.Domain.Entities
{
    public class BookingSeat
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int SeatNumber { get; set; }

        // FK → Booking
        [Required]
        [Column("booking_id")]
        public int BookingId { get; set; }

        [ForeignKey(nameof(BookingId))]
        public Booking Booking { get; set; }
    }
}
