using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CineBook.Domain.Entities
{
    public class Movie
    {
        [Key]
        [Column("id")]
        public int Id { get; set; }

        [Required, MaxLength(200)]
        [Column("title")]
        public string Title { get; set; }

        [Required]
        [Column("description")]
        public string Description { get; set; }

        [Required]
        [Column("duration_minutes")]
        public int DurationMinutes { get; set; }

        [Required]
        [Column("start_date")]
        public DateTime StartDate { get; set; } // lifespan start

        [Required]
        [Column("end_date")]
        public DateTime EndDate { get; set; }   // lifespan end

        [Column("poster_image_url")]
        [Required]
        public string PosterImageUrl { get; set; } // store URL or path

        [Column("genre")]
        [Required]
        public string Genre { get; set; } // e.g., Action, Drama, Comedy

        // Navigation
        public ICollection<ShowTime> ShowTimes { get; set; }
    }
}
