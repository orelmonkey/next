import React from 'react';

const ProductPage = async ({
  params,
  searchParams,
}: PageProps<'/products/[[...slug]]'>) => {
  const { slug } = await params;
  const { sortOrder } = await searchParams;

  return (
    <div>
      ProductPage {slug} {sortOrder}
    </div>
  );
};

export default ProductPage;
