namespace CineBook.Dtos
{
    public class BookingSeatInfoDto
    {
        public int SeatNumber { get; set; }
        public bool IsBooked { get; set; }
    }

    public class BookingDto
    {
        public int Id { get; set; }
        public int ShowTimeId { get; set; }
        public string UserId { get; set; } = string.Empty;
        public int NumberOfSeats { get; set; }
        public List<int> SeatNumbers { get; set; } = new List<int>();
    }

    public class CreateBookingDto
    {
        public int ShowTimeId { get; set; }
        public List<int> SeatNumbers { get; set; } = new List<int>();
    }
}
