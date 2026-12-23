/** GitHub Pages 가 알려 준 주소를 다듬는다. Enforce HTTPS 를 켜기 전에는 http 로 알려 준다 */
export function toSiteUrl(pagesUrl: string) {
  if (!pagesUrl) return "";
  const { host, pathname } = new URL(pagesUrl);
  if (pathname !== "/")
    throw new Error(
      `${host}${pathname} 처럼 주소 뒤에 폴더가 붙는 곳에서는 화면이 깨집니다. 저장소 이름을 "내아이디.github.io"로 바꾸거나 Settings → Pages 에서 도메인을 연결한 뒤 다시 실행하세요.\n` +
        `The blog does not work under a folder (${host}${pathname}). Rename the repository to "your-id.github.io", or set a custom domain in Settings → Pages, then run this again.`,
    );
  return `https://${host}`;
}

/** git 의 원격 주소에서 "계정/저장소"만 꺼낸다. 주소에 토큰이 들어 있어도 남기지 않는다 */
export const toRepository = (remote: string) => /([^/:@\s]+\/[^/:@\s]+?)(?:\.git)?\/?\s*$/.exec(remote)?.[1] ?? "";
