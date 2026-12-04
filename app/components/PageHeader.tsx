interface Props {
  title: React.ReactNode;
}

const PageHeader = ({ title }: Props) => {
  return <h2 className="text-3xl font-bold mb-4">{title}</h2>;
};

export default PageHeader;
