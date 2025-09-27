using Microsoft.AspNetCore.Identity;

namespace CineBook.Domain.Entities
{
    // Extend IdentityUser for custom fields if needed
    public class ApplicationUser : IdentityUser
    {
        // Extra fields can be added here, e.g.:
        // public string FullName { get; set; }

        // Navigation
        public ICollection<Booking> Bookings { get; set; }
    }
}

