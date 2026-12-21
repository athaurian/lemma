---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q159"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 49
question_label: "49"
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

49. (Calculus required) Let $f(x)$ and $g(x)$ be continuous functions on $[0, 1]$. Prove:

(a)
$$\left(\int_{0}^{1} f(x)g(x)\,dx\right)^2 \le \left(\int_{0}^{1} f^2(x)\,dx\right)\left(\int_{0}^{1} g^2(x)\,dx\right)$$

(b)
$$\left(\int_{0}^{1} [f(x) + g(x)]^2\,dx\right)^{1/2} \le \left(\int_{0}^{1} f^2(x)\,dx\right)^{1/2} + \left(\int_{0}^{1} g^2(x)\,dx\right)^{1/2}$$

[Hint: Use the Cauchy–Schwarz inequality.]

## Hint

Part (a) is the Cauchy–Schwarz inequality for the integral inner product $\langle f, g\rangle = \int_0^1 f g\,dx$. For (b), expand $\|f + g\|^2$ and bound $\langle f, g\rangle$ by (a).

## Solution

On $C[0, 1]$ with $\langle f, g\rangle = \int_0^1 f(x)g(x)\,dx$, the norm is $\|f\| = \left(\int_0^1 f^2(x)\,dx\right)^{1/2}$.

(a) The Cauchy–Schwarz inequality $\langle f, g\rangle^2 \le \|f\|^2\|g\|^2$ is exactly
$$\left(\int_{0}^{1} f(x)g(x)\,dx\right)^2 \le \left(\int_{0}^{1} f^2(x)\,dx\right)\left(\int_{0}^{1} g^2(x)\,dx\right).$$

(b) Expanding,
$$\|f + g\|^2 = \langle f + g, f + g\rangle = \|f\|^2 + 2\langle f, g\rangle + \|g\|^2.$$
By part (a), $\langle f, g\rangle \le |\langle f, g\rangle| \le \|f\|\|g\|$, so
$$\|f + g\|^2 \le \|f\|^2 + 2\|f\|\|g\| + \|g\|^2 = (\|f\| + \|g\|)^2.$$
Taking square roots gives $\|f + g\| \le \|f\| + \|g\|$, which is exactly the inequality in (b).
