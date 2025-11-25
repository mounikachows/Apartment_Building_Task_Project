# Build and run script using Maven Wrapper
# This downloads Maven automatically if not present

Write-Host "Setting up Maven Wrapper..." -ForegroundColor Green

# Download Maven Wrapper
$mavenWrapperUrl = "https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.2.0/maven-wrapper-3.2.0.jar"
$wrapperJarPath = ".mvn/wrapper/maven-wrapper.jar"

# Create directory if not exists
New-Item -ItemType Directory -Force -Path ".mvn/wrapper" | Out-Null

# Download wrapper jar
Write-Host "Downloading Maven Wrapper..." -ForegroundColor Yellow
Invoke-WebRequest -Uri $mavenWrapperUrl -OutFile $wrapperJarPath

Write-Host "Maven Wrapper setup complete!" -ForegroundColor Green
Write-Host "You can now run: .\mvnw.cmd spring-boot:run" -ForegroundColor Cyan
