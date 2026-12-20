---
id: "alin-worksheet-npc-asistensi-7-aljabar-linear-q09"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 7 Aljabar Linear"
paper_slug: "alin-asistensi-7-2025"
question_number: 9
question_label: "Slide 18"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-7-aljabar-linear-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 7 Aljabar Linear.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Multi-part problem. The deck's answer slides (pp. 19-20) use the weighted inner product 4p0q0 + 2p1q1 + 3p2q2."
---

## Problem

Diketahui $p = a_0 + a_1x + a_2x^2$, $q = b_0 + b_1x + b_2x^2$ dan $r = c_0 + c_1x + c_2x^2$ adalah sembarang vektor-vektor di $P^2$.

a) Berikan contoh **hasil kali dalam berbobot** di $P^2$ dan tunjukkan fungsi tersebut memenuhi seluruh aksioma fungsi hasil kali dalam.

b) Berdasarkan jawaban (a), hitung panjang vektor $x^2$.

c) Berdasarkan jawaban (a), apakah $x^2$ ortogonal dengan $2 + x$?

d) Apabila diberikan $H = \{p(x) = a + bx^2 | a, b \in R\}$, tentukan $H^\perp$. Jelaskan.

## Hint

A weighted inner product on $P^2$ is $\langle p,q \rangle = w_0p_0q_0 + w_1p_1q_1 + w_2p_2q_2$ with positive weights. Once one is chosen, use its induced norm and the same weights for orthogonality.

## Solution

a) Take $\langle p,q \rangle = 4p_0q_0 + 2p_1q_1 + 3p_2q_2$. All weights are positive, and the four axioms are satisfied.

1. Symmetry: $\langle p,q \rangle = 4p_0q_0 + 2p_1q_1 + 3p_2q_2 = 4q_0p_0 + 2q_1p_1 + 3q_2p_2 = \langle q,p \rangle$.
2. Additivity: $\langle p+q, r \rangle = 4(a_0+b_0)c_0 + 2(a_1+b_1)c_1 + 3(a_2+b_2)c_2 = \langle p,r \rangle + \langle q,r \rangle$.
3. Homogeneity: $\langle kp, q \rangle = 4(ka_0)q_0 + 2(ka_1)q_1 + 3(ka_2)q_2 = k\langle p,q \rangle$ for every scalar $k$.
4. Positivity: $\langle p,p \rangle = 4p_0^2 + 2p_1^2 + 3p_2^2 \ge 0$, and it equals zero exactly when $p_0 = p_1 = p_2 = 0$, that is, when $p = 0$.

b) $x^2 = 0 + 0x + 1x^2$, so

$$\|x^2\| = \sqrt{\langle x^2, x^2 \rangle} = \sqrt{4(0)^2 + 2(0)^2 + 3(1)^2} = \sqrt{3}.$$

c) $2 + x = 2 + 1x + 0x^2$, so

$$\langle x^2, 2+x \rangle = 4 \cdot 0 \cdot 2 + 2 \cdot 0 \cdot 1 + 3 \cdot 1 \cdot 0 = 0.$$

Yes, $x^2$ is orthogonal to $2 + x$.

d) $H = \{a + bx^2 \mid a,b \in R\}$ is the span of $\{1, x^2\}$. For $q = q_0 + q_1x + q_2x^2$, the condition $q \in H^\perp$ is $\langle q, 1 \rangle = 0$ and $\langle q, x^2 \rangle = 0$, that is $4q_0 = 0$ and $3q_2 = 0$. So $q_0 = q_2 = 0$ and $q = q_1x$. Therefore

$$H^\perp = \{cx \mid c \in R\} = \operatorname{span}\{x\}.$$