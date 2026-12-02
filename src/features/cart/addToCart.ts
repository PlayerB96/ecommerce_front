export type AddToCartInput = {
    productId: string;
    variantId: string;
    quantity: number;
  };
  
  /**
   * Stub: sustituir por la llamada al carrito de Spring cuando exista el contrato.
   * La firma ya identifica la línea por variante y no solo por producto.
   */
  export async function addToCart(input: AddToCartInput): Promise<void> {
    void input;
    await new Promise((resolve) => setTimeout(resolve, 400));
  }