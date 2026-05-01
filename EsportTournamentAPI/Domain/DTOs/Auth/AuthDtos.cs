namespace EsportTournamentAPI.Domain.DTOs.Auth;

public record LoginDto(string Email, string Password);
public record RegisterDto(string Username, string Email, string Password);
public record RefreshTokenDto(string RefreshToken);
public record AuthResponseDto(string AccessToken, string RefreshToken);
