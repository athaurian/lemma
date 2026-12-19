---
id: "dm2-ik22-tutorial-02-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tutorial 2 - Discrete Mathematics 2 (ik-22)"
paper_slug: "dm2-ik22-tutorial-02"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Pembahasan Tutorial 2.pdf (pp. 4-5)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Pembahasan Tutorial 2.pdf (pp. 4-5)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no academic year or term. Both are Unknown."
---

## Problem

GCD $(3015, 698) = s \cdot 3015 + t \cdot 698$
Apabila GCD $(3015, 698)$ dinyatakan sebagai kombinasi linear, maka $s$ dan $t$ secara berurutan bernilai

## Hint

Run the Euclidean algorithm on $3015$ and $698$, then run it backward to write the gcd as a combination of the two numbers.

## Solution

The Euclidean algorithm on $3015$ and $698$:

$$
\begin{aligned}
3015 &= 698 \cdot 4 + 223 \\
698 &= 223 \cdot 3 + 29 \\
223 &= 29 \cdot 7 + 20 \\
29 &= 20 \cdot 1 + 9 \\
20 &= 9 \cdot 2 + 2 \\
9 &= 2 \cdot 4 + 1 \\
2 &= 1 \cdot 2 + 0
\end{aligned}
$$

The last nonzero remainder is $1$, so $\gcd(3015, 698) = 1$.

Run the algorithm backward, substituting each remainder in terms of the previous two numbers:

$$
\begin{aligned}
1 &= 9 - 2 \cdot 4 \\
&= 9 - (20 - 9 \cdot 2) \cdot 4 \\
&= 9 \cdot 9 - 20 \cdot 4 \\
&= (29 - 20) \cdot 9 - 20 \cdot 4 \\
&= 29 \cdot 9 - 20 \cdot 13 \\
&= 29 \cdot 9 - (223 - 29 \cdot 7) \cdot 13 \\
&= 29 \cdot 100 - 223 \cdot 13 \\
&= (698 - 223 \cdot 3) \cdot 100 - 223 \cdot 13 \\
&= 698 \cdot 100 - 223 \cdot 313 \\
&= 698 \cdot 100 - (3015 - 698 \cdot 4) \cdot 313 \\
&= 698 \cdot 1352 - 3015 \cdot 313 \\
&= 3015 \cdot (-313) + 698 \cdot 1352
\end{aligned}
$$

So $s = -313$ and $t = 1352$. Check: $3015 \cdot (-313) + 698 \cdot 1352 = -943695 + 943696 = 1$.

## Rubric Notes

The source prints no point weights. Official solution's key lines, verbatim (math in KaTeX):

**Algoritma Euclidean:**

$$
\begin{aligned}
3015 &= 698 \cdot 4 + 223 \\
698 &= 223 \cdot 3 + 29 \\
223 &= 29 \cdot 7 + 20 \\
29 &= 20 \cdot 1 + 9 \\
20 &= 9 \cdot 2 + 2 \\
9 &= 2 \cdot 4 + 1 \\
2 &= 1 \cdot 2 + 0
\end{aligned}
$$

Diperoleh dengan algoritma euclidean bahwa $\gcd(3015, 698) = 1$.

Untuk memperoleh kombinasi linear dari $\gcd(3015, 698)$ dapat dilakukan dengan cara 'membalik' algoritma euclidean diatas.

$$
\begin{aligned}
1 &= 9 - 2 \cdot 4 \\
&= 9 - (20 - 9 \cdot 2) \cdot 4 \\
&= 9 \cdot 9 - 20 \cdot 4 \\
&= (29 - 20) \cdot 9 - 20 \cdot 4 \\
&= 29 \cdot 9 - 20 \cdot 13 \\
&= 29 \cdot 9 - (223 - 29 \cdot 7) \cdot 13 \\
&= 29 \cdot 100 - 223 \cdot 13 \\
&= (698 - 223 \cdot 3) \cdot 100 - 223 \cdot 13 \\
&= 698 \cdot 100 - 223 \cdot 313 \\
&= 698 \cdot 100 - (3015 - 698 \cdot 4) \cdot 313 \\
&= 698 \cdot 1352 - 3015 \cdot 313 \\
&= 3015 \cdot (-313) + 698 \cdot 1352
\end{aligned}
$$

Sehingga, $s = -313$ dan $t = 1352$.

Cross-checked with SymPy: $\gcd(3015, 698) = 1$ and $3015 \cdot (-313) + 698 \cdot 1352 = 1$.
