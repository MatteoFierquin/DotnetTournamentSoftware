using EsportTournamentAPI.Application.Interfaces.Repository;
using EsportTournamentAPI.Domain.Entities;
using EsportTournamentAPI.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace EsportTournamentAPI.Infrastructure.Repositories;

public class UserRepository : IUserRepository
{
    private readonly AppDbContext _context;

    public UserRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<User?> GetByEmailAsync(string email)
    {
        var normalizedEmail = email.Trim().ToLower();
        return await _context.Users.FirstOrDefaultAsync(u => u.Email.ToLower() == normalizedEmail);
    }

    public async Task<User?> GetByUsernameAsync(string username)
    {
        var normalizedUsername = username.Trim().ToLower();
        return await _context.Users.FirstOrDefaultAsync(u => u.Username.ToLower() == normalizedUsername);
    }

    public async Task<User?> GetByEmailOrUsernameAsync(string identifier)
    {
        var normalizedIdentifier = identifier.Trim().ToLower();
        return await _context.Users.FirstOrDefaultAsync(
            u => u.Email.ToLower() == normalizedIdentifier || u.Username.ToLower() == normalizedIdentifier
        );
    }

    public async Task<bool> ExistsByEmailAsync(string email)
    {
        var normalizedEmail = email.Trim().ToLower();
        return await _context.Users.AnyAsync(u => u.Email.ToLower() == normalizedEmail);
    }

    public async Task<bool> ExistsByUsernameAsync(string username)
    {
        var normalizedUsername = username.Trim().ToLower();
        return await _context.Users.AnyAsync(u => u.Username.ToLower() == normalizedUsername);
    }

    public async Task AddAsync(User user)
    {
        await _context.Users.AddAsync(user);
    }

    public async Task SaveChangesAsync()
    {
        await _context.SaveChangesAsync();
    }

    public async Task UpdateAsync(User user)
    {
        _context.Users.Update(user);
    }

    public async Task<User?> GetByIdAsync(Guid id)
    {
        return await _context.Users.FirstOrDefaultAsync(u => u.Id == id);
    }

    public async Task<User?> GetByRefreshTokenAsync(string refreshToken)
    {
        return await _context.Users.FirstOrDefaultAsync(u => u.RefreshToken == refreshToken);
    }
}
