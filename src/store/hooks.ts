import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "./store"

// Typed hooks prevent repeating Redux types in every component.
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
