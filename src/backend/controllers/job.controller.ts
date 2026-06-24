/**
 * 
 * @returns GET all job endpoint
 */

import { NextRequest } from "next/server";
import supabase from "../models";

export async function getJobsController(request:NextRequest) {
  const {data, error} = await supabase.from("jobs").select("*");

  if(error) {
    console.log(error);
    return {
      success: false,
      message: "Jobs not found",
      error: error.message,
    };
  }

  return {
    success: true,
    message: "Jobs controller working",
    data: data,
  };
}



/**
 * Get job by id endpoint
 */
export async function getSingleJobController(id: string) {
  const { data, error } = await supabase
    .from("jobs")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    return {
      success: false,
      message: "Job not found",
      error: error.message,
    };
  }

  return {
    success: true,
    message: "Single job fetched",
    data,
  };
}