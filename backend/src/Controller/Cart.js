export const findCartByUserId = async (req, res) => {
  const { id } = req.body;
//   const cart = await Cart.findOne({ userId: id }).populate("Products");
  res.json(cart);
};