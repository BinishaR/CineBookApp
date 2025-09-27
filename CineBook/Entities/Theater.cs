using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CineBook.Domain.Entities
{
    public class Theater
    {
        [Key]
        [Column("id")]
        public int Id { get; set; }

        [Required, MaxLength(150)]
        [Column("name")]
        public string Name { get; set; }

        [Required, MaxLength(250)]
        [Column("location")]
        public string Location { get; set; }

        [Required]
        [Column("capacity")]
        public int Capacity { get; set; }

        // Navigation
        public ICollection<ShowTime> ShowTimes { get; set; }
    }
}
