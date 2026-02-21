# Upload `src` folder in small batches

GitHub’s upload can fail with a whole folder. Use these **small batches** and set the path for each batch.

**Repo:** https://github.com/kalathiyahimalay43/ecommerce-website

---

## How to set the path on GitHub

1. Open the repo → **Add file** → **Upload files**.
2. In the upload area you’ll see **“Drag your files here”** and often a path box or **“Name your files”**.
3. **Before** adding files, type the path for this batch (e.g. `src/` or `src/context/`). If there’s no path box, after adding files you can **rename** each file to include the path (e.g. `src/main.jsx`).
4. Drag only the files listed for that batch → Commit.

---

## Batch 1 – Root of `src`  
**Path:** `src/`  
**Files (from `E:\javascript\src`):**  
- `main.jsx`  
- `App.jsx`  
- `index.css` (the one inside `src/styles` – do that in Batch 3)  

So for Batch 1 upload only: **main.jsx**, **App.jsx**.  
If your `src` has **style.css** (in `src` root), add that too.

---

## Batch 2 – Context  
**Path:** `src/context/`  
**Files (from `E:\javascript\src\context`):**  
- AuthContext.jsx  
- CartContext.jsx  
- ThemeContext.jsx  
- WishlistContext.jsx  
- SearchContext.jsx  

---

## Batch 3 – Styles  
**Path:** `src/styles/`  
**Files (from `E:\javascript\src\styles`):**  
- index.css  

---

## Batch 4 – Data  
**Path:** `src/data/`  
**Files (from `E:\javascript\src\data`):**  
- products.js  

---

## Batch 5 – Components (Navbar, Footer, ProductCard)  
**Path:** `src/components/Navbar/` → upload **Navbar.jsx**, **Navbar.css**.  
**Path:** `src/components/Footer/` → upload **Footer.jsx**, **Footer.css**.  
**Path:** `src/components/ProductCard/` → upload **ProductCard.jsx**, **ProductCard.css**.  

(Do one path at a time, then Commit, then next path.)

---

## Batch 6 – More components  
**Path:** `src/components/LazyImage/` → **LazyImage.jsx**  
**Path:** `src/components/Spinner/` → **Spinner.jsx**, **Spinner.css**  
**Path:** `src/components/StarRating/` → **StarRating.jsx**, **StarRating.css**  

---

## Batch 7 – Pages  
**Path:** `src/pages/Home/` → **Home.jsx**, **Home.css**  
**Path:** `src/pages/Login/` → **Login.jsx**, **Auth.css** (Auth.css is in Login folder)  
**Path:** `src/pages/Signup/` → **Signup.jsx**, **Auth.css**  
**Path:** `src/pages/Cart/` → **Cart.jsx**, **Cart.css**  
**Path:** `src/pages/Checkout/` → **Checkout.jsx**, **Checkout.css**  
**Path:** `src/pages/Wishlist/` → **Wishlist.jsx**, **Wishlist.css**  
**Path:** `src/pages/ProductDetails/` → **ProductDetails.jsx**, **ProductDetails.css**  
**Path:** `src/pages/ProductListing/` → **ProductListing.jsx**, **ProductListing.css**  

(One folder path at a time, then Commit.)

---

## If you can’t set a path

When uploading, **rename** the file so the name includes the path, e.g.:  
- `main.jsx` → **src/main.jsx**  
- `AuthContext.jsx` → **src/context/AuthContext.jsx**  
GitHub will create the folders from the path.

---

## Easier option: GitHub Desktop

1. Download **GitHub Desktop**: https://desktop.github.com/  
2. **File** → **Clone repository** → choose **kalathiyahimalay43/ecommerce-website** → Clone.  
3. In File Explorer, open the cloned folder and **delete** everything inside it (except the hidden `.git` folder).  
4. **Copy** everything from `E:\javascript` (including the whole **src** folder) into the cloned folder. Do **not** copy `node_modules` or `dist`.  
5. In GitHub Desktop: it will show all changes → write a summary like “Add src and full project” → **Commit** → **Push**.  

That uploads the entire `src` (and the rest of the project) in one go.
