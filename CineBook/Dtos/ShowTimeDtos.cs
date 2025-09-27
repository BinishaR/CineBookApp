namespace CineBook.Dtos
{
    public class ShowTimeDto
    {
        public int Id { get; set; }
        public int MovieId { get; set; }
        public string MovieTitle { get; set; } = string.Empty;
        public int TheaterId { get; set; }
        public string TheaterName { get; set; } = string.Empty;
        public DateTime StartTime { get; set; }
    }

    public class CreateShowTimeDto
    {
        public int MovieId { get; set; }
        public int TheaterId { get; set; }
        public DateTime StartTime { get; set; }
    }
}
