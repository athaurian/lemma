---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q26.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure is vector line art with no TikZ source, so the diagram is a monochrome raster crop of the original page."
---

## Problem

In $R^3$ the shear in the $xy$-direction by a factor $k$ is the matrix transformation that moves each point $(x, y, z)$ parallel to the $xy$-plane to the new position $(x + kz, y + kz, z)$. (See the accompanying figure.)

![A box sheared into a slanted parallelepiped, with a point (x, y, z) moving to (x + kz, y + kz, z)](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q26-fig1-fallback.png)

(a) Find the standard matrix for the shear in the $xy$-direction by a factor $k$.

(b) How would you define the shear in the $xz$-direction by a factor $k$ and the shear in the $yz$-direction by a factor $k$? What are the standard matrices for these matrix transformations?

## Hint

The standard matrix has the images of $\mathbf{e}_1$, $\mathbf{e}_2$, $\mathbf{e}_3$ as its columns. In part (b) rotate the roles of the coordinates cyclically: a shear "in the $xz$-direction" leaves $y$ alone and shifts $x$ and $z$ in proportion to $y$.

## Solution

(a) The shear sends
$$(x,y,z)\mapsto (x+kz,\ y+kz,\ z).$$
Thus the images of the standard basis vectors are
$$T(\mathbf{e}_1)=\begin{bmatrix}1\\0\\0\end{bmatrix},\quad T(\mathbf{e}_2)=\begin{bmatrix}0\\1\\0\end{bmatrix},\quad T(\mathbf{e}_3)=\begin{bmatrix}k\\k\\1\end{bmatrix},$$
so the standard matrix is
$$S_{xy}=\begin{bmatrix}1&0&k\\0&1&k\\0&0&1\end{bmatrix}.$$

(b) By the same pattern, the shear in the $xz$-direction leaves $y$ unchanged and shifts $x$ and $z$ in proportion to $y$:
$$(x,y,z)\mapsto (x+ky,\ y,\ z+ky),\qquad S_{xz}=\begin{bmatrix}1&k&0\\0&1&0\\0&k&1\end{bmatrix}.$$
The shear in the $yz$-direction leaves $x$ unchanged and shifts $y$ and $z$ in proportion to $x$:
$$(x,y,z)\mapsto (x,\ y+kx,\ z+kx),\qquad S_{yz}=\begin{bmatrix}1&0&0\\k&1&0\\k&0&1\end{bmatrix}.$$
Each of the three matrices differs from the identity only in two off-diagonal entries, and each has determinant $1$, so each shear is invertible (the inverse is the shear by factor $-k$).