# Bookmark API

## API Documentation

[View Full Documentation](https://documenter.getpostman.com/view/51601783/2sBXcHjfDz)

## Project Setup

```bash
npm install
```

## Run the Project

```bash
# development
npm run start

# watch mode
npm run start:dev
```

## API Endpoints

### Get all bookmarks

```
GET /bookmarks
```

### Get bookmark by ID

```
GET /bookmarks/:id
```

### Create a new bookmark

```
POST /bookmarks
```

```json
{
  "url": "https://example.com",
  "title": "Example",
  "description": "Optional",
  "tags": ["tag1", "tag2"]
}
```

### Update a bookmark

```
PATCH /bookmarks/:id
```

```json
{
  "url": "https://example.com",
  "title": "Updated Title",
  "description": "Optional",
  "tags": ["tag1"]
}
```

### Delete a bookmark

```
DELETE /bookmarks/:id
```
