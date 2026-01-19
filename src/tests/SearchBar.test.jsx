import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SearchBar from "../components/SearchBar";

describe("SearchBar", () => {
  test("updates input when typing", async () => {
    const setSearchQuery = vi.fn();

    render(
      <SearchBar searchQuery="" setSearchQuery={setSearchQuery} />
    );

    const input = screen.getByPlaceholderText(/search projects/i);

    await userEvent.type(input, "test");

    //  Better test — checks the actual UI result
    expect(input.value).toBe("test");

    //  Also confirm the handler was called (at least once)
    expect(setSearchQuery).toHaveBeenCalled();
  });
});
