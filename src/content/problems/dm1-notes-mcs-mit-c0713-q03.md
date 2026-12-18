---
id: "dm1-notes-mcs-mit-c0713-q03"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 27
question_label: "Problem 15.27"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q03.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 714-715 / book pp. 706-707)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.27.

The Tao of BOOKKEEPER: we seek enlightenment through contemplation of the word BOOKKEEPER.

(a) In how many ways can you arrange the letters in the word POKE?

(b) In how many ways can you arrange the letters in the word $BO_1O_2K$? Observe that we have subscripted the O's to make them distinct symbols.

(c) Suppose we map arrangements of the letters in $BO_1O_2K$ to arrangements of the letters in BOOK by erasing the subscripts. Indicate with arrows how the arrangements on the left are mapped to the arrangements on the right.

| left | right |
| --- | --- |
| $O_2BO_1K$ | $BOOK$ |
| $KO_2BO_1$ | $OBOK$ |
| $O_1BO_2K$ | $KOBO$ |
| $KO_1BO_2$ | $\ldots$ |
| $BO_1O_2K$ | |
| $BO_2O_1K$ | |
| $\ldots$ | |

(d) This is a $k$-to-1 mapping, young grasshopper? What is $k$?

(e) In light of the Division Rule, how many arrangements are there of BOOK?

(f) Very good, young master! How many arrangements are there of the letters in $KE_1E_2PE_3R$?

(g) Suppose we map each arrangement of $KE_1E_2PE_3R$ to an arrangement of KEEPER by erasing subscripts. List all the different arrangements of $KE_1E_2PE_3R$ that are mapped to REPEEK in this way.

(h) What kind of mapping is this?

(i) So how many arrangements are there of the letters in KEEPER?

Now you are ready to face the BOOKKEEPER!

(j) How many arrangements of $BO_1O_2K_1K_2E_1E_2PE_3R$ are there?

(k) How many arrangements of $BOOK_1K_2E_1E_2PE_3R$ are there?

(l) How many arrangements of $BOOKKE_1E_2PE_3R$ are there?

(m) How many arrangements of BOOKKEEPER are there?

Remember well what you have learned: subscripts on, subscripts off.

This is the Tao of Bookkeeper.

(n) How many arrangements of VOODOODOLL are there?

(o) How many length 52 sequences of digits contain exactly 17 two's, 23 fives, and 12 nines?

## Hint

Count arrangements with subscripts on (all symbols distinct), then divide by the number of ways the subscripts of each repeated letter can be permuted. For a $k$-to-1 map from a set of size $N$ onto a set of size $M$, the Division Rule gives $M = N/k$.

## Solution

(a) POKE has 4 distinct letters, so $4! = \boxed{24}$ arrangements.

(b) $BO_1O_2K$ has 4 distinct symbols, so $4! = \boxed{24}$ arrangements.

(c) Erasing subscripts sends both $O_2BO_1K$ and $O_1BO_2K$ to $OBOK$, sends both $KO_2BO_1$ and $KO_1BO_2$ to $KOBO$, and sends both $BO_1O_2K$ and $BO_2O_1K$ to $BOOK$. Every arrangement with subscripts has exactly one image without subscripts.

(d) Each word without subscripts has exactly 2 preimages (swap the two O's), so $k = \boxed{2}$.

(e) By the Division Rule, BOOK has $24/2 = \boxed{12}$ arrangements.

(f) $KE_1E_2PE_3R$ has 6 distinct symbols, so $6! = \boxed{720}$ arrangements.

(g) The arrangement REPEEK has the letters R, E, P, E, E, K, so the three E positions receive $E_1, E_2, E_3$ in any of $3! = 6$ ways:

$$\boxed{RE_1PE_2E_3K,\ RE_1PE_3E_2K,\ RE_2PE_1E_3K,\ RE_2PE_3E_1K,\ RE_3PE_1E_2K,\ RE_3PE_2E_1K}.$$

(h) It is a $\boxed{3!}$-to-1 mapping, since the three E's can be labeled in $3!$ ways.

(i) By the Division Rule, KEEPER has $720/6 = \boxed{120}$ arrangements, that is $6!/3!$.

(j) $BO_1O_2K_1K_2E_1E_2PE_3R$ has 10 distinct symbols, so $10! = \boxed{3{,}628{,}800}$ arrangements.

(k) In $BOOK_1K_2E_1E_2PE_3R$ the two O's are identical and all other symbols are distinct, so $10!/2! = \boxed{1{,}814{,}400}$.

(l) In $BOOKKE_1E_2PE_3R$ the two O's and the two K's are identical, so $10!/(2!\,2!) = \boxed{907{,}200}$.

(m) BOOKKEEPER has O twice, K twice and E three times, so $10!/(2!\,2!\,3!) = \boxed{151{,}200}$.

(n) VOODOODOLL has 10 letters: V once, O five times, D twice and L twice, so $10!/(5!\,2!\,2!) = \boxed{7{,}560}$.

(o) A length 52 digit sequence with 17 two's, 23 fives and 12 nines is a permutation of a multiset, so there are $\boxed{52!/(17!\,23!\,12!)}$ such sequences.
