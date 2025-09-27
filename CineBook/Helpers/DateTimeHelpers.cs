using System;

namespace CineBook.Helpers
{
    public static class DateTimeHelpers
    {
        public static bool IsActive(DateTime start, DateTime end)
        {
            var now = DateTime.UtcNow;
            return now >= start && now <= end;
        }
    }
}
