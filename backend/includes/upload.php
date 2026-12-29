<?php
const IMAGE_TYPES = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'image/gif' => 'gif'];
const IMAGE_MAX_BYTES = 2 * 1024 * 1024;

// Returns an error message, or null when the uploaded file is an acceptable image.
function image_error(array $file): ?string
{
    if ($file['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($file['tmp_name'])) {
        return 'The upload failed. Please try a smaller image.';
    }
    if ($file['size'] > IMAGE_MAX_BYTES) {
        return 'The image must be 2 MB or smaller';
    }
    $type = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
    if (!isset(IMAGE_TYPES[$type]) || !getimagesize($file['tmp_name'])) {
        return 'Use a JPG, PNG, WEBP or GIF image';
    }
    return null;
}

// Saves under media/<folder>/ with a random name and returns the relative path.
function save_image(array $file, string $folder): string
{
    $type = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
    $path = "media/$folder/" . bin2hex(random_bytes(12)) . '.' . IMAGE_TYPES[$type];
    $target = dirname(__DIR__) . '/' . $path;
    if (!is_dir(dirname($target))) {
        mkdir(dirname($target), 0755, true);
    }
    if (!move_uploaded_file($file['tmp_name'], $target)) {
        throw new RuntimeException('Could not save the upload');
    }
    return $path;
}

function delete_image(?string $path): void
{
    if ($path && preg_match('#^media/[a-z0-9_-]+/[a-f0-9]+\.(jpg|png|webp|gif)$#', $path)) {
        $file = dirname(__DIR__) . '/' . $path;
        if (is_file($file)) {
            unlink($file);
        }
    }
}
