# Stage 1: Build
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

# Copy solution and project files from current context
COPY CineBookSolution.sln ./
COPY CineBook/*.csproj ./CineBook/

# Restore dependencies using solution file
RUN dotnet restore CineBookSolution.sln

# Copy all source code for CineBook
COPY CineBook ./CineBook

WORKDIR /src/CineBook

# Publish the project
RUN dotnet publish -c Release -o /app

# Stage 2: Runtime
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app

# Copy the published app from build stage
COPY --from=build /app ./

# Expose port your app runs on
EXPOSE 5000

# Run the application
ENTRYPOINT ["dotnet", "CineBook.dll"]
