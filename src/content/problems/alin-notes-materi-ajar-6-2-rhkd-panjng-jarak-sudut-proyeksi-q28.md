---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 28
question_label: "Null(A), Row(A), Coll(A) saling ortogonal komplemen"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 53-55)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source uses Coll(A) for the column space. The proof is presented as a sequence of steps on pages 53 and 54, and page 55 derives the column space version."
  - "Academic year and term are not printed on the slides."
---

## Problem

Null(A) dan Row(A) saling ortogonal komplemen. Buktikan dengan langkah berikut:

(a) Ambil sembarang vektor $\mathbf{v}$ yang ortogonal dengan setiap vektor di ruang baris $A$, buktikan bahwa $A\mathbf{v} = \mathbf{0}$, yaitu $\mathbf{v} \in \operatorname{Null}(A)$

(b) Jika $A\mathbf{v} = \mathbf{0}$, buktikan $\mathbf{v}$ ortogonal terhadap setiap vektor di ruang baris $A$

Diketahui juga bahwa $\operatorname{Coll}(A^T) = \operatorname{Row}(A)$ dan $(\operatorname{Row}(A))^\perp = \operatorname{Null}(A)$. Tunjukkan bahwa $\operatorname{Coll}(A)$ dan $\operatorname{Null}(A^T)$ saling ortogonal komplemen, yaitu
$$(\operatorname{Coll}(A))^\perp = \operatorname{Null}(A^T).$$

## Hint

Write $A\mathbf{v}$ as the vector whose entries are the dot products of the rows of $A$ with $\mathbf{v}$. For the reverse direction, write an arbitrary vector of the row space as a linear combination of the rows. The column space part follows by applying the first result to $A^T$.

## Solution

Let $A$ be an $m\times n$ matrix with rows $\mathbf{r}_1, \ldots, \mathbf{r}_m \in R^n$. Then
$$A\mathbf{v} = \begin{bmatrix}\mathbf{r}_1\cdot\mathbf{v}\\ \mathbf{r}_2\cdot\mathbf{v}\\ \vdots\\ \mathbf{r}_m\cdot\mathbf{v}\end{bmatrix}.$$

(a) Suppose $\mathbf{v}$ is orthogonal to every vector of $\operatorname{Row}(A)$. Since each row $\mathbf{r}_i$ lies in $\operatorname{Row}(A)$, we have $\mathbf{r}_i\cdot\mathbf{v} = 0$ for every $i$. Hence every entry of $A\mathbf{v}$ is zero, so $A\mathbf{v} = \mathbf{0}$ and $\mathbf{v} \in \operatorname{Null}(A)$.

(b) Conversely, suppose $A\mathbf{v} = \mathbf{0}$. Then $\mathbf{r}_i\cdot\mathbf{v} = 0$ for every row $\mathbf{r}_i$. Any $\mathbf{k} \in \operatorname{Row}(A)$ is a linear combination $\mathbf{k} = c_1\mathbf{r}_1 + \cdots + c_m\mathbf{r}_m$, so
$$\mathbf{k}\cdot\mathbf{v} = c_1(\mathbf{r}_1\cdot\mathbf{v}) + \cdots + c_m(\mathbf{r}_m\cdot\mathbf{v}) = c_1\cdot 0 + \cdots + c_m\cdot 0 = 0.$$
Hence $\mathbf{v}$ is orthogonal to every vector of $\operatorname{Row}(A)$, that is $\mathbf{v} \in (\operatorname{Row}(A))^\perp$.

From (a) and (b), $\operatorname{Null}(A) = (\operatorname{Row}(A))^\perp$. Since $\dim\operatorname{Row}(A) + \dim\operatorname{Null}(A) = \operatorname{rank}(A) + \operatorname{nullity}(A) = n$, the row space and the null space are orthogonal complements in $R^n$.

For the column space, apply the result to $A^T$. Because $\operatorname{Row}(A^T) = \operatorname{Coll}(A)$ and $\operatorname{Null}(A^T) = (\operatorname{Row}(A^T))^\perp$, we get
$$\operatorname{Null}(A^T) = (\operatorname{Coll}(A))^\perp,$$
which is the same as $(\operatorname{Coll}(A))^\perp = \operatorname{Null}(A^T)$. In $R^m$ this says that the column space and the left null space are orthogonal complements.
