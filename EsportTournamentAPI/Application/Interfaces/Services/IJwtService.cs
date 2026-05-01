using EsportTournamentAPI.Domain.Entities;

namespace EsportTournamentAPI.Application.Interfaces.Services;

public interface IJwtService
{
    string GenerateAccessToken(User user);
    (string refreshToken, DateTime expiry) GenerateRefreshToken();
    Guid? ValidateRefreshToken(string token);
}