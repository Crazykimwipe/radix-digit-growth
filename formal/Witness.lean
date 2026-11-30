import Std

namespace RadixDigits

set_option maxRecDepth 100000
set_option maxHeartbeats 0

/-- Coefficients in ascending degree order. -/
def multiply (f g : List Int) : List Int :=
  (List.range (f.length + g.length - 1)).map fun n =>
    ((List.range (n + 1)).map fun i =>
      (f[i]?.getD 0) * (g[n-i]?.getD 0)).sum

def p : List Int := [1,1,1,0,0,0,1,1,0,0,0,1,1,1]

theorem cyclotomic_coefficients :
    multiply (multiply (multiply [1,1] [1,0,1]) [1,0,0,0,1])
      [1,0,0,-1,0,0,1] = p := by decide

def valueAtTwo (f : List Int) : Int := f.foldr (fun a t => a + 2*t) 0

theorem value_at_two : valueAtTwo p = 14535 := by decide

/-- A binomial product equal to p has three factors by evaluation at 1,
    with each exponent at most 13 by the degree. It fails already at 2. -/
theorem no_three_binomials :
    ∀ a b c : Fin 14,
    (1+2^a.val)*(1+2^b.val)*(1+2^c.val) ≠ (14535 : Nat) := by decide

#print axioms cyclotomic_coefficients
#print axioms value_at_two
#print axioms no_three_binomials

end RadixDigits
