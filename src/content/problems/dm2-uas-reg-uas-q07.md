---
id: "dm2-uas-reg-uas-q07"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "uas"
assessment_title: "UAS Matematika Diskret 2 (2022/2023)"
paper_slug: "dm2-uas-2022"
question_number: 7
question_label: "7"
points: 15
language: "id"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-uas-reg-uas-q07.py"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/[Reg] UAS.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE quiz attempt review (graded submission export): Question 7, Mark 13.33 out of 15.00 (Partially correct)."
  - "The incidence matrix is drawn as vector outlines in the source. It was read from a 600-DPI render of the region and cross-checked column by column (every column has exactly two 1s)."
  - "The review shows the attempt's Benar/Salah dropdowns and the two graph-traversal answers. The Euler sequence of the attempt was marked wrong, so the correct values were re-derived in pipeline/verify/dm2-uas-reg-uas-q07.py."
  - "Academic year and term come from the course breadcrumb (REG - Genap 2022/2023)."
---

## Problem

Diberikan representasi incidence matrix dari sebuah graf sederhana tidak berarah $G = (V,E)$ dengan $V = \{1,2,3,4,5,6,7\}$ dan $E = \{e_1,e_2,e_3,e_4,e_5,e_6,e_7,e_8\}$ sebagai berikut. (Urutan sesuai urutan pada himpunan $V$ dan $E$)

$$
\begin{bmatrix}
1 & 1 & 0 & 0 & 0 & 0 & 0 & 0 \\
0 & 0 & 0 & 0 & 0 & 1 & 0 & 1 \\
0 & 0 & 0 & 0 & 1 & 0 & 1 & 0 \\
0 & 0 & 1 & 0 & 0 & 0 & 0 & 1 \\
1 & 0 & 1 & 0 & 1 & 0 & 0 & 0 \\
0 & 1 & 0 & 1 & 0 & 1 & 0 & 0 \\
0 & 0 & 0 & 1 & 0 & 0 & 1 & 0
\end{bmatrix}
$$

Lengkapi informasi yang merepresentasikan graf $G$ dengan menentukan apakah setiap pernyataan berikut bernilai benar atau salah.

- $G$ merupakan graf bipartite: [Blank]
- $G$ memiliki maximal sekaligus maximum matching berukuran 2: [Blank]
- $G$ memiliki maximum matching berukuran 3: [Blank]
- $G$ memiliki maximum matching yang berukuran sama dengan perfect matching: [Blank]
- $G$ memiliki complete matching: [Blank]

Misalkan $H = (V,F)$ adalah graf komplemen dari $G$ sedemikian hingga $F = \{\{a,b\} \mid a \in V \wedge b \in V \wedge (a,b) \notin E\}$, serta $G \cup H = K_7$.

- $H$ memiliki [Blank] Euler, yaitu [Blank]
  (Jawaban berupa daftar vertex yang membentuk lintasan/sirkuit Euler, dipisahkan koma, tanpa spasi. Contoh penulisan: 1,2,3,4,5,6,7)
- $H$ memiliki [Blank] Hamilton, yaitu [Blank]
  (Jawaban berupa daftar vertex yang membentuk lintasan/sirkuit Hamilton, dipisahkan koma, tanpa spasi. Contoh penulisan: 1,2,3,4,5,6,7)

## Hint

Read each column of the incidence matrix as one edge: its two 1s are the endpoints. Then test bipartiteness by looking for an odd cycle, and compute a maximum matching by trying to match three disjoint edges. For $H$, note that $\deg_H(v) = 6 - \deg_G(v)$, and count the odd-degree vertices to decide between an Euler path and an Euler circuit.

## Solution

Reading the columns gives the edge set

$$E = \{\{1,5\}, \{1,6\}, \{4,5\}, \{6,7\}, \{3,5\}, \{2,6\}, \{3,7\}, \{2,4\}\}.$$

- **Bipartite:** no. The cycle $1-5-3-7-6-1$ has odd length $5$, so $G$ is not bipartite (Salah).
- **Maximal and maximum matching of size 2:** a maximal matching of size 2 exists, for example $\{\{2,6\},\{3,5\}\}$, since the leftover vertices $1,4,7$ span no edge. The maximum matching has size 3, so such a matching is not maximum (Salah).
- **Maximum matching of size 3:** yes, for example $\{\{1,6\},\{2,4\},\{3,7\}\}$ (Benar).
- **Maximum matching equal to perfect matching:** no perfect matching can exist on an odd number of vertices (Salah).
- **Complete matching:** no. A complete matching would saturate one side of a bipartition, and $G$ is not bipartite, while a perfect matching is impossible with 7 vertices (Salah).

For the complement $H$ inside $K_7$, the degrees are $\deg_H(v) = 6 - \deg_G(v)$, giving degree 4 at $1,2,3,4,7$ and degree 3 at $5,6$. Exactly two vertices have odd degree, so $H$ has an Euler path but no Euler circuit:

- **Euler:** *lintasan (saja)*, for example $5,7,4,6,5,2,7,1,4,3,2,1,3,6$ (from $5$ to $6$).
- **Hamilton:** *sirkuit (sekaligus lintasan)*, for example $1,2,3,4,6,5,7,1$.

## Rubric Notes

Point weight printed in the source: Question 7, Mark 13.33 out of 15.00 (Partially correct).

The review shows the attempt's Benar/Salah dropdowns as all correct, and the Hamilton answer $1,2,3,4,6,5,7,1$ as correct. The attempt's Euler answer $1,2,3,4,6,5,7,2,5,6,3,1,4,7,1$ was marked wrong (it repeats the edge $5-6$).

Every value was re-derived in pipeline/verify/dm2-uas-reg-uas-q07.py.
