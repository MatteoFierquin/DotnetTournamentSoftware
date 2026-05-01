using EsportTournamentAPI.Application.Interfaces.Repository;
using EsportTournamentAPI.Application.Interfaces.Services;
using EsportTournamentAPI.Domain.DTOs.Auth;
using EsportTournamentAPI.Domain.Entities;

namespace EsportTournamentAPI.Application.Services;

public class AuthService
{
    private readonly IUserRepository _repo;
    private readonly IJwtService _jwt;

    public AuthService(IUserRepository repo, IJwtService jwt)
    {
        _repo = repo;
        _jwt = jwt;
    }

    public async Task<AuthResponseDto> Login(string email, string password)
    {
        var identifier = email.Trim();
        var user = await _repo.GetByEmailOrUsernameAsync(identifier);

        if (user == null || !BCrypt.Net.BCrypt.Verify(password, user.PasswordHash))
            throw new Exception("Invalid credentials");

        var accessToken = _jwt.GenerateAccessToken(user);
        var (refreshToken, refreshExpiry) = _jwt.GenerateRefreshToken();

        user.RefreshToken = refreshToken;
        user.RefreshTokenExpiry = refreshExpiry;
        await _repo.UpdateAsync(user);
        await _repo.SaveChangesAsync();

        return new AuthResponseDto(accessToken, refreshToken);
    }

    public async Task<AuthResponseDto> Register(RegisterDto dto)
    {
        var normalizedEmail = dto.Email.Trim();
        var normalizedUsername = dto.Username.Trim();

        if (string.Equals(normalizedEmail, normalizedUsername, StringComparison.OrdinalIgnoreCase))
            throw new Exception("Le username doit etre different de l'email.");

        if (await _repo.ExistsByEmailAsync(normalizedEmail))
            throw new Exception("L'email est déjà utilisé.");

        if (await _repo.ExistsByUsernameAsync(normalizedUsername))
            throw new Exception("Le username est déjà utilisé.");

        var user = new User
        {
            Username = normalizedUsername,
            Email = normalizedEmail,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password),
            Role = "User",
            CreatedAt = DateTime.UtcNow
        };

        var (refreshToken, refreshExpiry) = _jwt.GenerateRefreshToken();
        user.RefreshToken = refreshToken;
        user.RefreshTokenExpiry = refreshExpiry;

        await _repo.AddAsync(user);
        await _repo.SaveChangesAsync();

        var accessToken = _jwt.GenerateAccessToken(user);
        return new AuthResponseDto(accessToken, refreshToken);
    }

    public async Task<AuthResponseDto> Refresh(string refreshToken)
    {
        var user = await _repo.GetByRefreshTokenAsync(refreshToken);

        if (user == null || user.RefreshTokenExpiry < DateTime.UtcNow)
            throw new Exception("Invalid or expired refresh token");

        var accessToken = _jwt.GenerateAccessToken(user);
        var (newRefreshToken, newRefreshExpiry) = _jwt.GenerateRefreshToken();

        user.RefreshToken = newRefreshToken;
        user.RefreshTokenExpiry = newRefreshExpiry;
        await _repo.UpdateAsync(user);
        await _repo.SaveChangesAsync();

        return new AuthResponseDto(accessToken, newRefreshToken);
    }
}