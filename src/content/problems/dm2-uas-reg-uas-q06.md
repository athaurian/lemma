---
id: "dm2-uas-reg-uas-q06"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "uas"
assessment_title: "UAS Matematika Diskret 2 (2022/2023)"
paper_slug: "dm2-uas-2022"
question_number: 6
question_label: "6"
points: 15
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-uas-reg-uas-q06.py"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/[Reg] UAS.pdf (p. 6)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE quiz attempt review (graded submission export): Question 6, Mark 15.00 out of 15.00 (Correct)."
  - "The directed graph is a raster image in the source. It was redrawn as TikZ (pipeline/diagrams_src/dm2-uas-reg-uas-q06-fig1.tex) and compared against the source crop."
  - "The 8 x 8 adjacency matrix of the attempt is replaced by blank cells in the Problem. Its values are given in the Solution."
  - "All filled-in values were re-derived from the adjacency matrix in pipeline/verify/dm2-uas-reg-uas-q06.py."
  - "Academic year and term come from the course breadcrumb (REG - Genap 2022/2023)."
---

## Problem

Diberikan graf berarah $G = (V,E)$ sebagai berikut.

![Directed graph G on vertices 0 to 7](/diagrams/dm2-uas-reg-uas-q06-fig1.svg)

Lengkapi representasi adjacency matrix dari graf $G$ jika urutan vertexnya adalah: 0,1,2,3,4,5,6,7.

$$
\begin{bmatrix}
\square & \square & \square & \square & \square & \square & \square & \square \\
\square & \square & \square & \square & \square & \square & \square & \square \\
\square & \square & \square & \square & \square & \square & \square & \square \\
\square & \square & \square & \square & \square & \square & \square & \square \\
\square & \square & \square & \square & \square & \square & \square & \square \\
\square & \square & \square & \square & \square & \square & \square & \square \\
\square & \square & \square & \square & \square & \square & \square & \square \\
\square & \square & \square & \square & \square & \square & \square & \square
\end{bmatrix}
$$

- $G$ merupakan graf yang [Blank] dan memiliki [Blank] komponen terhubung kuat atau strongly connected component
- $G$ memiliki [Blank] lintasan sepanjang 2

Misalkan graf $H$ adalah underlying undirected graph dari graf $G$.

- Edge connectivity dari graf $H$ adalah [Blank] dengan contoh cut edge atau edge cut set yang berukuran sama dengan edge connectivity adalah: [Blank]
  (Jawaban berupa himpunan tuple yang ditulis dalam urutan menaik dan tanpa spasi, contoh format penulisan: {(0,5),(0,6),(1,3),(2,7)})
- Vertex connectivity dari graf $H$ adalah [Blank] dengan contoh cut vertex atau vertex cut/separating set yang berukuran sama dengan vertex connectivity adalah: [Blank]
  (Jawaban berupa himpunan vertex ditulis dalam urutan menaik dan tanpa spasi, contoh format penulisan: {1,4,5,6})
- $H$ dapat diwarnai minimal dengan [Blank] warna sedemikian hingga setiap vertex yang bertetangga memiliki warna berbeda

## Hint

Read each row of the adjacency matrix as the out-neighbours of its vertex. For $H$, forget the arrows: an edge cut is a set of edges whose removal disconnects the graph, and a vertex cut plays the same role with vertices. For colouring, look for an odd cycle to rule out two colours.

## Solution

With vertices ordered $0,1,2,3,4,5,6,7$, the adjacency matrix of $G$ is

$$A =
\begin{bmatrix}
0 & 1 & 0 & 0 & 0 & 0 & 1 & 0 \\
0 & 0 & 0 & 1 & 0 & 0 & 0 & 0 \\
0 & 1 & 0 & 0 & 0 & 0 & 0 & 1 \\
0 & 0 & 1 & 0 & 1 & 0 & 0 & 0 \\
0 & 0 & 0 & 0 & 0 & 1 & 0 & 0 \\
1 & 0 & 0 & 1 & 0 & 0 & 0 & 1 \\
0 & 0 & 1 & 0 & 1 & 0 & 0 & 0 \\
1 & 0 & 0 & 0 & 0 & 0 & 1 & 0
\end{bmatrix}
$$

- **Connectivity:** $G$ is strongly connected (a breadth-first search from every vertex reaches all of $V$). Thus it is *terhubung kuat* (strongly connected) and has 1 strongly connected component.
- **Paths of length 2:** each intermediate vertex $k$ contributes $\operatorname{in}(k) \cdot \operatorname{out}(k)$ paths of length 2, and summing over $k$ gives 27.

For the underlying undirected graph $H$:

- **Edge connectivity:** $\lambda(H) = 3$. One minimum edge cut is $\{(0,1),(1,3),(2,1)\}$ (written as undirected edges, the same set as $\{(0,1),(1,2),(1,3)\}$).
- **Vertex connectivity:** $\kappa(H) = 3$. One minimum vertex cut is $\{0,2,3\}$.
- **Chromatic number:** $\chi(H) = 3$. $H$ contains the triangle $1-2-3$, so two colours do not suffice, and a valid 3-colouring is $\{0,2,4\} \mapsto 1$, $\{1,5,6\} \mapsto 2$, $\{3,7\} \mapsto 3$.

## Rubric Notes

Point weight printed in the source: Question 6, Mark 15.00 out of 15.00 (Correct).

The attempt's filled values, all marked correct in the review:

- adjacency matrix as above
- *terhubung kuat*, 1 component
- 27 paths of length 2
- edge connectivity 3 with $\{(0,1),(1,3),(2,1)\}$
- vertex connectivity 3 with $\{0,2,3\}$
- 3 colours

Every value was re-derived independently in pipeline/verify/dm2-uas-reg-uas-q06.py.
