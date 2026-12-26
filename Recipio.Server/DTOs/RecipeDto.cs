using Recipio.Server.Data;

namespace Recipio.Server.DTOs
{
    public class RecipeDto
    {
        public string Title { get; set; } = string.Empty;
        public string? ImageUrl { get; set; }
        public RecipeCategory Category { get; set; }
        public string? SourceUrl { get; set; }
        public string Instructions { get; set; } = string.Empty;
        public bool IsFavorite { get; set; }
    }
}
