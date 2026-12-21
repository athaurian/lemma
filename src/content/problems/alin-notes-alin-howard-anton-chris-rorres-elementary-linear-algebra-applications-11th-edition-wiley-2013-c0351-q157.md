---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q157"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 47
question_label: "47"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 377 / book p. 363)"
rubric_files: []
has_diagram: false
---

## Problem

47. Prove: If $w_1, w_2, \dots, w_n$ are positive real numbers, and if $u = (u_1, u_2, \dots, u_n)$ and $v = (v_1, v_2, \dots, v_n)$ are any two vectors in $R^n$, then
$$|w_1u_1v_1 + w_2u_2v_2 + \cdots + w_nu_nv_n| \le (w_1u_1^2 + w_2u_2^2 + \cdots + w_nu_n^2)^{1/2}(w_1v_1^2 + w_2v_2^2 + \cdots + w_nv_n^2)^{1/2}.$$

## Hint

Since the weights are positive, apply the ordinary Cauchy–Schwarz inequality to the vectors $(\sqrt{w_1}u_1, \dots, \sqrt{w_n}u_n)$ and $(\sqrt{w_1}v_1, \dots, \sqrt{w_n}v_n)$.

## Solution

Because $w_i > 0$, the real square roots $\sqrt{w_i}$ exist. Define
$$x = (\sqrt{w_1}u_1, \dots, \sqrt{w_n}u_n), \qquad y = (\sqrt{w_1}v_1, \dots, \sqrt{w_n}v_n).$$
The Cauchy–Schwarz inequality in $R^n$ gives $|\langle x, y\rangle| \le \|x\|\|y\|$, that is,
$$\left|\sum_{i=1}^{n} w_iu_iv_i\right| \le \left(\sum_{i=1}^{n} w_iu_i^2\right)^{1/2}\left(\sum_{i=1}^{n} w_iv_i^2\right)^{1/2},$$
which is the claimed inequality. Note that the right-hand expression is exactly the Cauchy–Schwarz inequality for the weighted inner product $\langle u, v\rangle = \sum w_iu_iv_i$, which is an inner product precisely because all $w_i > 0$.
