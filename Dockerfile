FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

RUN apt-get update \
    && apt-get install -y --no-install-recommends curl ca-certificates \
    && curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
    && apt-get install -y --no-install-recommends nodejs \
    && npm --version \
    && rm -rf /var/lib/apt/lists/*

COPY Recipio.Server/Recipio.Server.csproj Recipio.Server/
COPY Recipio.Client/Recipio.Client.esproj Recipio.Client/
RUN dotnet restore Recipio.Server/Recipio.Server.csproj

COPY . .
RUN dotnet publish Recipio.Server/Recipio.Server.csproj --configuration Release --output /app/publish --no-restore --property:BuildProjectReferences=false --property:PublishCommand="echo Skipping frontend build"

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
ENV ASPNETCORE_ENVIRONMENT=Production
EXPOSE 8080

COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "Recipio.Server.dll"]
