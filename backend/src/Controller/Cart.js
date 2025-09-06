export const findCartByUserId = async (req, res) => {
  try {
    const { id } = req.body;
    //   const cart = await Cart.findOne({ userId: id }).populate("Products");
    res.json(cart);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
