---
id: "dm1-notes-mcs-mit-c0663-q22"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 22
question_label: "15.22"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0663-q22.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 710)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Answer the following questions with a number or a simple formula involving factorials and binomial coefficients. Briefly explain your answers.

(a) How many ways are there to order the 26 letters of the alphabet so that no two of the vowels a, e, i, o, u appear consecutively and the last letter in the ordering is not a vowel? Hint: Every vowel appears to the left of a consonant.

(b) How many ways are there to order the 26 letters of the alphabet so that there are at least two consonants immediately following each vowel?

(c) In how many different ways can $2n$ students be paired up?

(d) Two $n$-digit sequences of digits 0,1,...,9 are said to be of the same type if the digits of one are a permutation of the digits of the other. For $n = 8$, for example, the sequences 03088929 and 00238899 are the same type. How many types of $n$-digit sequences are there?

## Hint

For (a) and (b), arrange the 21 consonants first and insert vowels, keeping in mind that a vowel consumes the two consonants after it. For (c), order the students and divide by the overcount. For (d), a type is a multiset of digits.

## Solution

(a) Arrange the 21 consonants in a row, which can be done in $21!$ ways. The vowels must occupy distinct gaps with no two adjacent, and the last letter is not a vowel, so the gap after the final consonant is forbidden. That leaves 21 allowed gaps (before the first consonant and between consecutive consonants). Choose 5 gaps and order the vowels in them:
$$\boxed{21! \cdot 5! \cdot \binom{21}{5}}.$$

(b) Mark each vowel together with the two consonants immediately after it. These blocks are disjoint, since one vowel's two consonants cannot be shared with another vowel. Replacing each such block by a single symbol $X$ turns a valid ordering into an ordering of $v = 5$ copies of $X$ and $21 - 2\cdot 5 = 11$ consonants, which can be done in $\binom{11 + 5}{5} = \binom{16}{5}$ ways. Expanding back, assign the 21 consonants to their positions in $21!$ ways and order the 5 vowels in $5!$ ways:
$$\boxed{21! \cdot 5! \cdot \binom{16}{5}}.$$

(c) Line the $2n$ students up in $(2n)!$ orders and pair consecutive students. Each pairing arises from $2^n$ orders of the pairs and $n!$ orders of the pairs themselves, so the number is
$$\boxed{\frac{(2n)!}{2^n n!}}.$$

(d) A type is determined by how many digits 0, 1, ..., 9 occur, so it is a multiset of size $n$ from 10 digits. The number is
$$\binom{n + 10 - 1}{n} = \boxed{\binom{n+9}{9}}.$$
