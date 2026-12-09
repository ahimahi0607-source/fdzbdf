import Product from "../models/Product.js";
import fileService from "../services/fileService.js";

class ProductController {
  async GetAll(req, res) {
    try {
      const products = await Product.find();
      res.status(200).json(products);
    } catch (err) {
      res.status(404).json("Ошибка при получении товаров: " + err);
    }
  }
  async Create(req, res) {
    try {
      let filesPath = [];

      if (req.files && req.files.images) {
        const files = Array.isArray(req.files.images)
          ? req.files.images
          : [req.files.images];

        for (const file of files) {
          const checkFile = await fileService.saveFile(file);
          if (!file) {
            return res.send("Ошибка при добавлении файла ", checkFile);
          }
          filesPath.push(checkFile);
        }
      }

      const {
        brand,
        model,
        title,
        description,
        price,
        quantity,
        storage,
        color,
        screen,
        camera,
        battery,
        os,
        cpu,
        ram,
      } = req.body;
      const product = await Product.create({
        brand,
        model,
        title,
        description,
        price,
        quantity,
        storage,
        color,
        specs: { screen, camera, battery, os, cpu, ram },
        images: filesPath,
        author: {
          id: req.user._id,
          firstName: req.user.firstName,
          lastName: req.user.lastName,
        },
      });

      res.status(200).json(product);
    } catch (err) {
      res.status(400).json("Ошибка при создании товара: " + err);
    }
  }

  async editProduct(req, res) {
    try {
      const { id } = req.params;
      const {
        brand,
        model,
        title,
        description,
        price,
        quantity,
        storage,
        color,
        screen,
        camera,
        battery,
        os,
        cpu,
        ram,
      } = req.body;
      const product = await Product.findByIdAndUpdate(
        id,
        {
          brand,
          model,
          title,
          description,
          price,
          quantity,
          storage,
          color,
          screen,
          camera,
          battery,
          os,
          cpu,
          ram,
        },
        { new: true }
      );
      res.status(200).json(product);
    } catch (err) {
      res.status(400).json("Ошибка при изменении товара: ", +err);
    }
  }

  async Delete(req, res) {
    try {
      const { id } = req.params;
      const productDelete = await Product.findByIdAndDelete(id);
      if (!productDelete) {
        res.status(404).json({ message: "Товар не найден" });
      }
      res.status(200).json({ message: "Товар успешно удален" });
    } catch (error) {
      res.status(500).json({ message: "ошибка при удалении товара: " + error });
    }
  }
}

export default new ProductController();
