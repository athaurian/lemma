---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q170"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 339 / book p. 325)"
rubric_files: []
has_diagram: false
---

## Problem

36. In this problem you will prove the complex analog of the Cauchy–Schwarz inequality.

(a) Prove: If $k$ is a complex number, and $\mathbf{u}$ and $\mathbf{v}$ are vectors in $C^n$, then

$$(\mathbf{u} - k\mathbf{v})\cdot(\mathbf{u} - k\mathbf{v}) = \mathbf{u}\cdot\mathbf{u} - \overline{k}(\mathbf{u}\cdot\mathbf{v}) - k\overline{(\mathbf{u}\cdot\mathbf{v})} + k\overline{k}(\mathbf{v}\cdot\mathbf{v}).$$

(b) Use the result in part (a) to prove that

$$0 \le \mathbf{u}\cdot\mathbf{u} - \overline{k}(\mathbf{u}\cdot\mathbf{v}) - k\overline{(\mathbf{u}\cdot\mathbf{v})} + k\overline{k}(\mathbf{v}\cdot\mathbf{v}).$$

(c) Take $k = (\mathbf{u}\cdot\mathbf{v})/(\mathbf{v}\cdot\mathbf{v})$ in part (b) to prove that

$$|\mathbf{u}\cdot\mathbf{v}| \le \|\mathbf{u}\|\,\|\mathbf{v}\|.$$

## Hint

In part (a), expand the left side with the distributive property and use $\mathbf{u}\cdot(k\mathbf{v}) = \overline{k}(\mathbf{u}\cdot\mathbf{v})$ and $\mathbf{v}\cdot\mathbf{u} = \overline{\mathbf{u}\cdot\mathbf{v}}$. In part (b), use the positivity of the norm. In part (c), note that $\mathbf{v}\cdot\mathbf{v}$ is real.

## Solution

(a) By Theorem 5.3.3,

$$(\mathbf{u} - k\mathbf{v})\cdot(\mathbf{u} - k\mathbf{v}) = (\mathbf{u} - k\mathbf{v})\cdot\mathbf{u} - (\mathbf{u} - k\mathbf{v})\cdot(k\mathbf{v})$$

$$= \mathbf{u}\cdot\mathbf{u} - (k\mathbf{v})\cdot\mathbf{u} - \mathbf{u}\cdot(k\mathbf{v}) + (k\mathbf{v})\cdot(k\mathbf{v})$$

$$= \mathbf{u}\cdot\mathbf{u} - k(\mathbf{v}\cdot\mathbf{u}) - \overline{k}(\mathbf{u}\cdot\mathbf{v}) + k\overline{k}(\mathbf{v}\cdot\mathbf{v}).$$

Since $\mathbf{v}\cdot\mathbf{u} = \overline{\mathbf{u}\cdot\mathbf{v}}$, this is the stated identity.

(b) The left side is $\|\mathbf{u} - k\mathbf{v}\|^2 = (\mathbf{u} - k\mathbf{v})\cdot(\mathbf{u} - k\mathbf{v})$, which is nonnegative by part (e) of Theorem 5.3.3. Hence the right side is nonnegative:

$$0 \le \mathbf{u}\cdot\mathbf{u} - \overline{k}(\mathbf{u}\cdot\mathbf{v}) - k\overline{(\mathbf{u}\cdot\mathbf{v})} + k\overline{k}(\mathbf{v}\cdot\mathbf{v}).$$

(c) If $\mathbf{v} = \mathbf{0}$, then $|\mathbf{u}\cdot\mathbf{v}| = 0 = \|\mathbf{u}\|\,\|\mathbf{v}\|$ and the inequality is trivial. Assume $\mathbf{v} \ne \mathbf{0}$, so $\mathbf{v}\cdot\mathbf{v} = \|\mathbf{v}\|^2 > 0$, and take

$$k = \frac{\mathbf{u}\cdot\mathbf{v}}{\mathbf{v}\cdot\mathbf{v}}, \qquad \overline{k} = \frac{\overline{\mathbf{u}\cdot\mathbf{v}}}{\mathbf{v}\cdot\mathbf{v}}.$$

Substituting into the inequality of part (b), with $k\overline{k} = \dfrac{|\mathbf{u}\cdot\mathbf{v}|^2}{(\mathbf{v}\cdot\mathbf{v})^2}$,

$$0 \le \|\mathbf{u}\|^2 - \frac{|\mathbf{u}\cdot\mathbf{v}|^2}{\mathbf{v}\cdot\mathbf{v}} - \frac{|\mathbf{u}\cdot\mathbf{v}|^2}{\mathbf{v}\cdot\mathbf{v}} + \frac{|\mathbf{u}\cdot\mathbf{v}|^2}{\mathbf{v}\cdot\mathbf{v}} = \|\mathbf{u}\|^2 - \frac{|\mathbf{u}\cdot\mathbf{v}|^2}{\|\mathbf{v}\|^2}.$$

Therefore $|\mathbf{u}\cdot\mathbf{v}|^2 \le \|\mathbf{u}\|^2\|\mathbf{v}\|^2$, and taking square roots gives $|\mathbf{u}\cdot\mathbf{v}| \le \|\mathbf{u}\|\,\|\mathbf{v}\|$.
