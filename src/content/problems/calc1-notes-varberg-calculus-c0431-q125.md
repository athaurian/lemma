---
id: "calc1-notes-varberg-calculus-c0431-q125"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 125
question_label: "Problem Set 8.3 #34"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q125.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

The **Pareto probability density function** has the form

$$f(x)=\begin{cases}\dfrac{CM^k}{x^{k+1}}, & \text{if } x\ge M\\[2mm] 0, & \text{if } x<M\end{cases}$$

where $k$ and $M$ are positive constants.

(a) Find the value of $C$ that makes $f(x)$ a probability density function.

(b) For the value of $C$ found in part (a), find the value of the mean $\mu$. Is the mean finite for all positive $k$? If not, how does the mean depend on $k$?

(c) For the value of $C$ found in part (a), find the variance $\sigma^2$. How does the variance depend on $k$?

## Hint

Require $\int_M^\infty f=1$ to get $C$. Then $E(X^m)=CM^k\int_M^\infty x^{m-k-1}dx$, which converges only when $k>m$.

## Solution

(a) $$\int_M^{\infty}\frac{CM^k}{x^{k+1}}dx=CM^k\left[-\frac{1}{kx^k}\right]_M^{\infty}=\frac{C}{k}.$$

Setting this equal to 1 gives $C=\boxed{k}$, so $f(x)=\dfrac{kM^k}{x^{k+1}}$ for $x\ge M$.

(b) $$\mu=kM^k\int_M^{\infty}x^{-k}dx=kM^k\cdot\frac{M^{1-k}}{k-1}=\boxed{\frac{kM}{k-1}}\quad(k>1).$$

The mean is finite only for $k>1$; it is infinite for $0<k\le 1$, and it decreases toward $M$ as $k$ grows.

(c) $$E(X^2)=kM^k\int_M^{\infty}x^{1-k}dx=\frac{kM^2}{k-2}\quad(k>2),$$

so

$$\sigma^2=E(X^2)-\mu^2=\frac{kM^2}{k-2}-\frac{k^2M^2}{(k-1)^2}=\boxed{\frac{kM^2}{(k-2)(k-1)^2}}\quad(k>2).$$

The variance is finite only for $k>2$; it blows up as $k\to 2^+$ and decreases as $k$ grows.
