Feature: Add owner form
  The add owner page should expose the expected controls and validation.

  Scenario: The add owner form is available
    Given I open the add owner page
    Then the add owner form should be visible

  Scenario: License year validation is shown for invalid owner data
    Given I open the add owner page
    When I fill the add owner form with invalid license year data
    And I submit the add owner form
    Then the license year validation message should be "License year must be after birthdate."

