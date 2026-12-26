using System.Security.Cryptography;
using System.Text;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Recipio.Server.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly string _password;

    public AuthController()
    {
        _password = Environment.GetEnvironmentVariable("RECIPIO_PASSWORD")
            ?? throw new InvalidOperationException("RECIPIO_PASSWORD ist nicht gesetzt.");
    }

    [AllowAnonymous]
    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        var expected = Encoding.UTF8.GetBytes(_password);
        var supplied = Encoding.UTF8.GetBytes(request.Password ?? string.Empty);
        var valid = CryptographicOperations.FixedTimeEquals(expected, supplied);

        if (!valid)
        {
            return Unauthorized();
        }

        await HttpContext.SignInAsync(
            CookieAuthenticationDefaults.AuthenticationScheme,
            new System.Security.Claims.ClaimsPrincipal(
                new System.Security.Claims.ClaimsIdentity(
                    new[] { new System.Security.Claims.Claim("recipio", "shared") },
                    CookieAuthenticationDefaults.AuthenticationScheme)));

        return Ok();
    }

    [AllowAnonymous]
    [HttpGet("status")]
    public IActionResult Status() => User.Identity?.IsAuthenticated == true
        ? Ok()
        : Unauthorized();

    [AllowAnonymous]
    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
        return NoContent();
    }

    public sealed record LoginRequest(string? Password);
}
