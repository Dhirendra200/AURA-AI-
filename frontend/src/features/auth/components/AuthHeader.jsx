import Logo from "../../../components/common/Logo";

const AuthHeader = ({
  title,
  subtitle,
}) => {
  return (
    <div className="mb-8 text-center">

      <Logo size="md" />

      <div className="mt-8">

        <h1 className="text-3xl font-bold text-[var(--text-primary)]">
          {title}
        </h1>

        <p className="mt-3 text-[15px] leading-6 text-[var(--text-secondary)]">
          {subtitle}
        </p>

      </div>

    </div>
  );
};

export default AuthHeader;  