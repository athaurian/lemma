---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q120"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 35
question_label: "35*"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 364)"
rubric_files: []
references: []
has_diagram: false
has_illegible: false
---

## Problem

Show that if $a_1, a_2, \ldots, a_n$ are $n$ distinct real numbers, exactly $n-1$ multiplications are used to compute the product of these $n$ numbers no matter how parentheses are inserted into their product. [Hint: Use strong induction and consider the last multiplication.]

## Hint

Strong induction on $n$. The last multiplication combines a product of $r$ numbers with one of $n-r$ numbers, so the count is $(r-1) + (n-r-1) + 1 = n-1$.

## Solution

Let $P(n)$ be the statement that computing a product of $n$ distinct real numbers uses exactly $n-1$ multiplications, for every way of inserting parentheses.

**Basis step ($n = 1$).** No multiplication is used, and $n - 1 = 0$.

**Inductive step.** Assume $P(j)$ for all $1 \le j \le k$ and consider a product of $k+1$ numbers with some parenthesization. Its outermost (last) multiplication combines a product of $r$ numbers with a product of $k+1-r$ numbers, where $1 \le r \le k$. Both sub-products involve at most $k$ numbers, so by the inductive hypothesis they use $r-1$ and $k-r$ multiplications. The total is
$$(r-1) + (k-r) + 1 = k = (k+1) - 1.$$

**Conclusion.** By strong induction, exactly $n-1$ multiplications are used for every $n$ and every parenthesization.
