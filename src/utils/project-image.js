// 시안에 기재된 파일명을 그대로 사용합니다. 준비된 사진만 빌드에 포함합니다.
const files = import.meta.glob('../image/project/*.jpg', { eager: true, import: 'default' })

export function projectImageUrl(filename) {
  return files[`../image/project/${filename}`]
}
