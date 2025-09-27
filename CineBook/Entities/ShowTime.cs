using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CineBook.Domain.Entities
{
    public class ShowTime
    {
        [Key]
        [Column("id")]
        public int Id { get; set; }

        [Required]
        [Column("start_time")]
        public DateTime StartTime { get; set; }

        // FK → Movie
        [Required]
        [Column("movie_id")]
        public int MovieId { get; set; }

        [ForeignKey(nameof(MovieId))]
        public Movie Movie { get; set; }

        // FK → Theater
        [Required]
        [Column("theater_id")]
        public int TheaterId { get; set; }

        [ForeignKey(nameof(TheaterId))]
        public Theater Theater { get; set; }

        // Navigation
        public ICollection<Booking> Bookings { get; set; }
    }
}
