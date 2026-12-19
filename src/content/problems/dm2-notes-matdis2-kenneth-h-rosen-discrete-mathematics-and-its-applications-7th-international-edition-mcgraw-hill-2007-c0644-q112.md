---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q112"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 112
question_label: "Supp. #45"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 659 / book p. 638)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

45. Is the lattice $(\mathbf{Z}^{+}, \mid)$ distributive?

## Hint

In this lattice the meet is the greatest common divisor and the join is the least common multiple. Compare the exponent of each prime on both sides of the distributive identity.

## Solution

Yes. Here $x \wedge y = \gcd(x, y)$ and $x \vee y = \operatorname{lcm}(x, y)$, and for a prime $p$ the exponent in $\gcd$ is the minimum of the exponents and in $\operatorname{lcm}$ the maximum. For nonnegative integers $\alpha, \beta, \gamma$,

$$\min(\alpha, \max(\beta, \gamma)) = \max(\min(\alpha, \beta), \min(\alpha, \gamma)),$$

because the two sides both equal the median of the three numbers: if $\alpha$ is largest the left side is $\max(\beta, \gamma)$ and the right side is the larger of $\beta, \gamma$, and the other cases are similar. Applying this to the exponent of each prime in

$$a \wedge (b \vee c) = \gcd(a, \operatorname{lcm}(b, c)) \quad \text{and} \quad (a \wedge b) \vee (a \wedge c) = \operatorname{lcm}(\gcd(a, b), \gcd(a, c))$$

shows the two integers are equal. The dual identity is proved the same way. Hence $(\mathbf{Z}^{+}, \mid)$ is distributive.
