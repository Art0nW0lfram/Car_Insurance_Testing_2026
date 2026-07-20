Feature: Owners filtering
  Users should be able to filter the owners list by driver category.

  Scenario: Filter owners by category A
    Given I open the owners page
    When I filter owners by driver category "A"
    Then only owners with driver category "A" should be visible

