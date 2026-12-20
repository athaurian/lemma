---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 19
question_label: "Contoh 22"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-2-tl-di-re-dan-nve-shared-q19.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 53)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 22: Rotasi di $\mathbb{R}^2$

• Rotasi sebesar $\alpha$ berlawanan arah jarum jam

• Persamaan $T\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} x^* \\ y^* \end{pmatrix}$

$x = r\cos\beta$, $y = r\sin\beta$

$x^* = r\cos(\beta + \alpha)$, $y^* = r\sin(\beta + \alpha)$

## Hint

Expand $\cos(\beta + \alpha)$ and $\sin(\beta + \alpha)$ with the angle-sum identities, then substitute $x = r\cos\beta$ and $y = r\sin\beta$.

## Solution

Using the angle-sum identities:

$$x^* = r\cos\beta\cos\alpha - r\sin\beta\sin\alpha = x\cos\alpha - y\sin\alpha$$

$$y^* = r\cos\beta\sin\alpha + r\sin\beta\cos\alpha = x\sin\alpha + y\cos\alpha$$

Therefore

$$T\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} x\cos\alpha - y\sin\alpha \\ x\sin\alpha + y\cos\alpha \end{pmatrix} = \begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}.$$

The standard matrix is

$$[T] = \begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}.$$

It is an orthogonal matrix: its columns $(\cos\alpha, \sin\alpha)$ and $(-\sin\alpha, \cos\alpha)$ are orthonormal. Its determinant is $\cos^2\alpha + \sin^2\alpha = 1$. The map sends $(1, 0)$ to $(\cos\alpha, \sin\alpha)$ and $(0, 1)$ to $(-\sin\alpha, \cos\alpha)$.
