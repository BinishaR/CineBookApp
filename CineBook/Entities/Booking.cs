using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CineBook.Domain.Entities
{
    public class Booking
    {
        [Key]
        [Column("id")]
        public int Id { get; set; }

        [Required]
        [Column("booking_date")]
        public DateTime BookingDate { get; set; } = DateTime.UtcNow;

        // FK → ShowTime
        [Required]
        [Column("show_time_id")]
        public int ShowTimeId { get; set; }

        [ForeignKey(nameof(ShowTimeId))]
        public ShowTime ShowTime { get; set; }

        // FK → User (ApplicationUser)
        [Required]
        [Column("user_id")]
        public string UserId { get; set; }

        [ForeignKey(nameof(UserId))]
        public ApplicationUser User { get; set; }

        // Navigation
        public ICollection<BookingSeat> BookingSeats { get; set; }
    }
}
