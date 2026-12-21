---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.7 (Leontief Economic Models)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex107"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 601 / book p. 587)"
rubric_files: []
references:
  - kind: theorem
    label: "Theorem 10.7.3"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 599
    excerpt: "A consumption matrix $C$ is productive if and only if there is some production vector $\\mathbf{x} \\ge 0$ such that $\\mathbf{x} > C\\mathbf{x}$."
has_diagram: false
---

## Problem

(Calculus required) Prove Theorem 10.7.3 as follows:

(a) Prove the "only if" part of the theorem, that is, show that if $C$ is a productive consumption matrix, then there is a vector $\mathbf{x} \ge \mathbf{0}$ such that $\mathbf{x} > C\mathbf{x}$.

(b) Prove the "if" part of the theorem as follows:

*Step 1.* Show that if there is a vector $\mathbf{x}^* \ge \mathbf{0}$ such that $C\mathbf{x}^* < \mathbf{x}^*$, then $\mathbf{x}^* > \mathbf{0}$.

*Step 2.* Show that there is a number $\lambda$ such that $0 < \lambda < 1$ and $C\mathbf{x}^* < \lambda\mathbf{x}^*$.

*Step 3.* Show that $C^n\mathbf{x}^* < \lambda^n\mathbf{x}^*$ for $n = 1, 2, \ldots$.

*Step 4.* Show that $C^n \to 0$ as $n \to \infty$.

*Step 5.* By multiplying out, show that $(I - C)(I + C + C^2 + \cdots + C^{n-1}) = I - C^n$ for $n = 1, 2, \ldots$.

*Step 6.* By letting $n \to \infty$ in Step 5, show that the matrix infinite sum $S = I + C + C^2 + \cdots$ exists and that $(I - C)S = I$.

*Step 7.* Show that $S \ge 0$ and that $S = (I - C)^{-1}$.

*Step 8.* Show that $C$ is a productive consumption matrix.

## Hint

All entries of a consumption matrix are nonnegative, so $C\mathbf{u} \ge \mathbf{0}$ for $\mathbf{u} \ge \mathbf{0}$ and $\mathbf{u} \le \mathbf{v}$ implies $C\mathbf{u} \le C\mathbf{v}$. Use the geometric series bound $\sum \lambda^n = 1/(1 - \lambda)$ to show that the matrix series converges entry by entry.

## Solution

Throughout, $C$ is an $n \times n$ consumption matrix, so $C \ge 0$ entrywise. By Definition 1, $C$ is productive exactly when $(I - C)^{-1}$ exists and $(I - C)^{-1} \ge 0$. We use repeatedly that $C \ge 0$ gives $C\mathbf{u} \ge \mathbf{0}$ for $\mathbf{u} \ge \mathbf{0}$, and that $\mathbf{u} \le \mathbf{v}$ implies $C\mathbf{u} \le C\mathbf{v}$.

**(a) The "only if" part.** Assume $C$ is productive and put $S = (I - C)^{-1} \ge 0$. Let $\mathbf{1}$ be the vector of all ones and set $\mathbf{x} = S\mathbf{1}$. Then $\mathbf{x} \ge \mathbf{0}$ because $S \ge 0$ and $\mathbf{1} > \mathbf{0}$. Since $(I - C)S = I$, we get
$$(I - C)\mathbf{x} = \mathbf{1},$$
so $\mathbf{x} - C\mathbf{x} = \mathbf{1} > \mathbf{0}$, that is, $\mathbf{x} > C\mathbf{x}$.

**(b) The "if" part.** Assume that some $\mathbf{x}^* \ge \mathbf{0}$ satisfies $C\mathbf{x}^* < \mathbf{x}^*$.

*Step 1.* Rewriting the hypothesis,
$$\mathbf{x}^* = (\mathbf{x}^* - C\mathbf{x}^*) + C\mathbf{x}^*.$$
The first term is strictly positive and $C\mathbf{x}^* \ge \mathbf{0}$ since $\mathbf{x}^* \ge \mathbf{0}$ and $C \ge 0$. Therefore $\mathbf{x}^* > \mathbf{0}$.

*Step 2.* Since $\mathbf{x}^* > \mathbf{0}$, the ratios $(C\mathbf{x}^*)_i/(\mathbf{x}^*)_i$ are defined for every $i$. If $C\mathbf{x}^* = \mathbf{0}$, take $\lambda = 1/2$, and then $C\mathbf{x}^* = \mathbf{0} < \lambda\mathbf{x}^*$ because $\mathbf{x}^* > \mathbf{0}$. Otherwise let
$$\mu = \max_i \frac{(C\mathbf{x}^*)_i}{(\mathbf{x}^*)_i}.$$
The hypothesis $C\mathbf{x}^* < \mathbf{x}^*$ gives $\mu < 1$, and $\mu > 0$ because $C\mathbf{x}^* \neq \mathbf{0}$. Choose any $\lambda$ with $\mu < \lambda < 1$, for instance $\lambda = (1 + \mu)/2$. Then $C\mathbf{x}^* \le \mu\mathbf{x}^* < \lambda\mathbf{x}^*$.

*Step 3.* We prove $C^n\mathbf{x}^* < \lambda^n\mathbf{x}^*$ by induction on $n$. The case $n = 1$ is Step 2. If $C^n\mathbf{x}^* < \lambda^n\mathbf{x}^*$, then, using $C \ge 0$ and then $C\mathbf{x}^* < \lambda\mathbf{x}^*$,
$$C^{n+1}\mathbf{x}^* = C(C^n\mathbf{x}^*) \le C(\lambda^n\mathbf{x}^*) = \lambda^n C\mathbf{x}^* < \lambda^n\lambda\mathbf{x}^* = \lambda^{n+1}\mathbf{x}^*.$$

*Step 4.* Since $C^n\mathbf{x}^* \ge \mathbf{0}$ and $0 \le C^n\mathbf{x}^* < \lambda^n\mathbf{x}^*$ with $\lambda < 1$, every entry of $C^n\mathbf{x}^*$ tends to $0$. Let $\mathbf{e}_j$ be the $j$-th standard basis vector and let $m = \min_i \mathbf{x}^*_i > 0$. Since $\mathbf{e}_j \le (1/m)\mathbf{x}^*$,
$$\mathbf{0} \le C^n\mathbf{e}_j \le \frac{1}{m}C^n\mathbf{x}^* \to \mathbf{0}.$$
The vector $C^n\mathbf{e}_j$ is the $j$-th column of $C^n$, so every entry of $C^n$ tends to $0$, that is, $C^n \to 0$ as $n \to \infty$.

*Step 5.* Multiplying out,
$$(I - C)(I + C + C^2 + \cdots + C^{n-1}) = (I + C + \cdots + C^{n-1}) - (C + C^2 + \cdots + C^n) = I - C^n.$$
The factors commute, so $(I + C + \cdots + C^{n-1})(I - C) = I - C^n$ as well.

*Step 6.* Let $S_N = I + C + C^2 + \cdots + C^{N-1}$. Since $C \ge 0$, every entry of $S_N$ is nondecreasing in $N$. By Step 3,
$$S_N\mathbf{x}^* = \sum_{n=0}^{N-1} C^n\mathbf{x}^* \le \sum_{n=0}^{N-1}\lambda^n\mathbf{x}^* < \frac{1}{1 - \lambda}\mathbf{x}^*.$$
Fix $i$ and $j$. All terms of $S_N\mathbf{x}^*$ are nonnegative, so $(S_N)_{ij}\mathbf{x}^*_j \le (S_N\mathbf{x}^*)_i \le \frac{\mathbf{x}^*_i}{1 - \lambda}$, hence $(S_N)_{ij} \le \frac{\mathbf{x}^*_i}{(1 - \lambda)\mathbf{x}^*_j}$. Each entry of $S_N$ is a monotone bounded sequence, so it converges. The matrix infinite sum
$$S = I + C + C^2 + \cdots = \lim_{N \to \infty} S_N$$
therefore exists. Letting $n \to \infty$ in Step 5 and using $C^n \to 0$ gives $(I - C)S = I$.

*Step 7.* Every $S_N \ge 0$, so the entrywise limit satisfies $S \ge 0$. From $(I - C)S = I$ and the analogous identity $S(I - C) = I$ obtained by letting $n \to \infty$ in the second half of Step 5, the matrix $I - C$ is invertible with $S = (I - C)^{-1}$.

*Step 8.* By Step 7, $(I - C)^{-1}$ exists and equals $S \ge 0$. By Definition 1, $C$ is a productive consumption matrix. Together with part (a) this proves Theorem 10.7.3.
