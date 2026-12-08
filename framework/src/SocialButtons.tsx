type SocialButtonsProps = {
  onSocialClick: () => void;
};

export default function SocialButtons({ onSocialClick }: SocialButtonsProps) {
  return (
    <div>
      <button type="button" onClick={onSocialClick}>
        Войти через Google
      </button>
      <button type="button" onClick={onSocialClick}>
        Войти через Apple
      </button>
    </div>
  );
}