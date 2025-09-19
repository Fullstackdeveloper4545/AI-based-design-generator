"use client";
import axios, { AxiosRequestConfig, AxiosResponse } from "axios";
import { BASE_URL as apiUrl } from "../../constants/baseUrl";
import {
  DataProvider,
  GetListParams,
  GetOneParams,
  UpdateParams,
  GetManyParams,
  GetManyReferenceParams,
  UpdateManyParams,
  CreateParams,
  DeleteParams,
  DeleteManyParams,
  GetListResult,
  GetOneResult,
  GetManyResult,
  GetManyReferenceResult,
  UpdateResult,
  UpdateManyResult,
  CreateResult,
  DeleteResult,
  DeleteManyResult,
  RaRecord,
} from "react-admin";

interface HttpClientOptions extends AxiosRequestConfig {
  headers?: { [key: string]: string };
}

const httpClient = (url: string, options: HttpClientOptions) => {
  const token = localStorage.getItem("token");
  return axios({
    url,
    ...options,
    headers: {
      ...options.headers,
      Authorization: token ? `Bearer ${token}` : "",
    },
  });
};

const dataProvider: DataProvider = {
  getList: async <RecordType extends RaRecord>(
    resource: string,
    params: GetListParams
  ) => {
    try {
      const res: AxiosResponse = await httpClient(`${apiUrl}/${resource}`, {
        method: "GET",
        params: params.filter,
      });
      console.log(`Data for ${resource}:`, res.data);

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = res.data.map((item: any) => ({
        ...item,
        id: item._id,
      }));

      return { data, total: res.data.length } as GetListResult<RecordType>;
    } catch (error) {
      console.error(`Error fetching ${resource}:`, error);
      throw error;
    }
  },

  getOne: async <RecordType extends RaRecord>(
    resource: string,
    params: GetOneParams<RecordType>
  ) => {
    try {
      const res: AxiosResponse = await httpClient(
        `${apiUrl}/${resource}/${params.id}`,
        {
          method: "GET",
        }
      );
      console.log(`Data for ${resource} with id ${params.id}:`, res.data);
      const data = {
        ...res.data.data,
        id: res.data.data._id,
      };

      return { data } as GetOneResult<RecordType>;
    } catch (error) {
      console.error(`Error fetching ${resource} with id ${params.id}:`, error);
      throw error;
    }
  },

  update: async <RecordType extends RaRecord>(
    resource: string,
    params: UpdateParams<RecordType>
  ) => {
    try {
      const res: AxiosResponse = await httpClient(
        `${apiUrl}/${resource}/edit/${params.id}`,
        {
          method: "PUT",
          data: params.data,
        }
      );
      console.log(`Updated ${resource} with id ${params.id}:`, res.data);

      const data = {
        ...res.data,
        id: res.data._id,
      };

      return { data } as UpdateResult<RecordType>;
    } catch (error) {
      console.error(`Error updating ${resource} with id ${params.id}:`, error);
      throw error;
    }
  },

  // Mock implementations for the remaining methods
  getMany: async <RecordType extends RaRecord>(
    resource: string,
    params: GetManyParams
  ) => {
    console.log("getMany method called");
    return { data: [] } as GetManyResult<RecordType>;
  },

  getManyReference: async <RecordType extends RaRecord>(
    resource: string,
    params: GetManyReferenceParams
  ) => {
    console.log("getManyReference method called");
    return { data: [], total: 0 } as GetManyReferenceResult<RecordType>;
  },

  updateMany: async <RecordType extends RaRecord>(
    resource: string,
    params: UpdateManyParams
  ) => {
    console.log("updateMany method called");
    return { data: [] } as UpdateManyResult<RecordType>;
  },

  create: async <RecordType extends RaRecord>(
    resource: string,
    params: CreateParams
  ) => {
    console.log("create method called");
    return { data: {} } as CreateResult<RecordType>;
  },

  delete: async <RecordType extends RaRecord>(
    resource: string,
    params: DeleteParams
  ) => {
    console.log("delete method called");
    return { data: {} } as DeleteResult<RecordType>;
  },

  deleteMany: async <RecordType extends RaRecord>(
    resource: string,
    params: DeleteManyParams
  ) => {
    console.log("deleteMany method called");
    return { data: [] } as DeleteManyResult<RecordType>;
  },
};

export default dataProvider;
