---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd-q19"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-4 (Kelas A & B, RHKD)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd"
question_number: 19
question_label: "NO 19"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A & B (RHKD).pdf (pp. 37-41)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Misalkan $\mathbf{u} = (u_1,u_2)$ dan $\mathbf{v} = (v_1,v_2)$ merupakan vektor-vektor di $\mathbb{R}^2$. Buktikan apakah fungsi di bawah ini dapat menjadi fungsi hasil kali dalam
$$\langle \mathbf{u},\mathbf{v}\rangle = 3u_1v_1 + 2u_2v_2$$

## Hint

Check each of the four axioms in turn. For positivity, use the fact that both coefficients are positive.

## Solution

Yes, the function is an inner product on $\mathbb{R}^2$. Take arbitrary vectors and a scalar:
$$u = (u_1,u_2), \quad v = (v_1,v_2), \quad w = (w_1,w_2), \quad k \in \mathbb{R}.$$

1. Symmetry:
$$\langle u,v\rangle = 3u_1v_1 + 2u_2v_2 = 3v_1u_1 + 2v_2u_2 = \langle v,u\rangle.$$
2. Additivity:
$$\langle u+v,w\rangle = 3(u_1+v_1)w_1 + 2(u_2+v_2)w_2 = (3u_1w_1 + 2u_2w_2) + (3v_1w_1 + 2v_2w_2) = \langle u,w\rangle + \langle v,w\rangle.$$
3. Homogeneity:
$$\langle ku,v\rangle = 3(ku_1)v_1 + 2(ku_2)v_2 = k(3u_1v_1 + 2u_2v_2) = k\langle u,v\rangle.$$
4. Positivity:
$$\langle v,v\rangle = 3v_1^{2} + 2v_2^{2} \ge 0,$$
with equality exactly when $v_1 = v_2 = 0$, that is $v = 0$, since $3 > 0$ and $2 > 0$.

All four axioms are satisfied, so the function is an inner product. It is the weighted dot product with weights $3$ and $2$.
