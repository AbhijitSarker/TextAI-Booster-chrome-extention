# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- SpecEngine documentation structure
- Comprehensive API documentation
- Architecture documentation
- Database schema documentation
- Feature specifications
- Development SOPs
- Coding standards documentation

## [0.0.21] - 2024-02-04

### Added
- Transcript processing endpoint (`/process-transcript`)
- Summary generation with OpenAI GPT
- Email service for sending summaries
- S3 service for file uploads
- Vector store service for embeddings
- Transcript processor module
- Summary generator module

### Changed
- Enhanced webhook handler with token refresh
- Improved error handling in API endpoints
- Updated meeting bot with better lifecycle management

### Fixed
- Token expiration handling in webhook
- Meeting join flow improvements
- File cleanup management

## [0.0.20] - Previous Version

### Added
- Initial meeting bot implementation
- Zoom SDK bindings
- Flask API server
- OAuth flow implementation
- Webhook handling
- Audio/video recording
- Transcription with OpenAI Whisper

### Changed
- SDK binding improvements
- Bot process management

### Fixed
- Audio recording issues
- SDK callback handling

## Initial Documentation Setup - 2024-02-04

- Implemented SpecEngine documentation structure
- Created comprehensive documentation from codebase
- Populated all standard documentation files
- Established documentation maintenance procedures
