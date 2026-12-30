import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

export async function conectarDB() {
  const db = await open({
    filename: './database.sqlite',
    driver: sqlite3.Database
  });

  // 1. Tabla de categorías
  await db.exec(`
    CREATE TABLE IF NOT EXISTS categorias (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL UNIQUE
    )
  `);

  // 2. Tabla de productos (conectada con categorias mediante categoriaId)
  await db.exec(`
    CREATE TABLE IF NOT EXISTS productos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      descripcion TEXT,
      precio REAL NOT NULL,
      stock INTEGER DEFAULT 0,
      activo INTEGER DEFAULT 1,
      categoriaId INTEGER,
      imagen TEXT,
      FOREIGN KEY (categoriaId) REFERENCES categorias(id)
    )
  `);

  // 3. Tabla de pedidos
  await db.exec(`
    CREATE TABLE IF NOT EXISTS pedidos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fecha TEXT NOT NULL,
      cliente TEXT,
      estado TEXT DEFAULT 'pendiente',
      items TEXT NOT NULL,
      total REAL NOT NULL
    )
  `);

  // 4. Tabla de usuarios (para el login del administrador)
  await db.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL
    )
  `);

  return db;
}