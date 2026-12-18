---
id: "dm1-slides-strong-induction-bagian-2-q05"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Strong Induction (Bagian 2)"
paper_slug: "dm1-slides-strong-induction-bagian-2"
question_number: 5
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "strong-induction"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-strong-induction-bagian-2-q05.py"
source_files:
  - "md_01/slides/strong_induction_bagian_2_upd_301120_0809.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No rubric or answer key exists for the Latihan exercises. Uniqueness is checked exhaustively for small n and the even/odd induction reductions are checked in pipeline/verify/dm1-slides-strong-induction-bagian-2-q05.py."
  - "The slides print no academic year or term, so both are Unknown."
  - "The source writes the powers as 2 with raised exponents (2^0, 2^1, 2^2, 2^3), confirmed against the span dump."
---

## Problem

Gunakan strong induction untuk menunjukkan bahwa setiap n bilangan bulat positif dapat dituliskan sebagai penjumlahan bilangan-bilangan hasil pangkat 2 yang unik ($2^0$, $2^1$, $2^2$, $2^3$, dst). [Petunjuk: Untuk inductive step, pertimbangkan untuk membagi ini ke dalam beberapa kasus yaitu saat k + 1 adalah bilangan genap dan saat k+1 ganjil. Saat k+1 adalah bilangan genap, maka (k + 1)/2 adalah suatu bilangan bulat.]

## Hint

Prove both existence and uniqueness at once with strong induction. For the step on $n = k+1$, split by parity. If $n$ is even, apply the hypothesis to $n/2$ and double every term. If $n$ is odd, apply it to $(n-1)/2$, double, and append $2^0$. For uniqueness, compare parities to decide whether $2^0$ occurs, then divide by 2 and invoke the hypothesis on a smaller number.

## Solution

Let $P(n)$ be the statement that $n$ is a sum of distinct powers of 2, with a unique set of exponents. We prove $P(n)$ for every integer $n \ge 1$ by strong induction.

**Base case ($n = 1$).** $1 = 2^0$, and no other sum of distinct powers of 2 equals 1.

**Inductive step.** Let $n = k+1 \ge 2$ and assume $P(j)$ for every $1 \le j \le k$.

*Existence.* If $n$ is even, set $m = n/2$. Then $1 \le m \le k$, and the hypothesis writes $m = \sum_{e \in E} 2^e$ for a finite set $E$ of exponents, which makes $n = 2m = \sum_{e \in E} 2^{e+1}$. If $n$ is odd, set $m = (n-1)/2$. Then $1 \le m \le k$, and by the hypothesis $m = \sum_{e \in E} 2^e$, so $n = 2m + 1 = 2^0 + \sum_{e \in E} 2^{e+1}$. All exponents $e+1$ are at least 1, which means $2^0$ appears exactly once.

*Uniqueness.* Suppose $n = \sum_{e \in E} 2^e = \sum_{f \in F} 2^f$ with $E, F$ finite sets of distinct exponents. Every term except possibly $2^0$ is even, so $n$ is odd exactly when $0 \in E$, and exactly when $0 \in F$. If $0 \in E$ and $0 \in F$, then subtracting 1 and dividing by 2 yields
$$\frac{n-1}{2} = \sum_{e \in E \setminus \{0\}} 2^{e-1} = \sum_{f \in F \setminus \{0\}} 2^{f-1}.$$
Since $(n-1)/2 < n$, the hypothesis applies and $E \setminus \{0\} = F \setminus \{0\}$, which means $E = F$. If $0 \notin E$ and $0 \notin F$, then $n$ is even and
$$\frac{n}{2} = \sum_{e \in E} 2^{e-1} = \sum_{f \in F} 2^{f-1}.$$
Since $n/2 < n$, the hypothesis applies and $E = F$.

Both parts of $P(n)$ are established, so by strong induction every positive integer has a unique representation as a sum of distinct powers of 2. This representation is exactly the binary expansion of $n$. $\blacksquare$
